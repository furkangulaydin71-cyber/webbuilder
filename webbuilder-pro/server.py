import base64
import hashlib
import hmac
import json
import os
import secrets
import smtplib
import sqlite3
from datetime import datetime, timedelta, timezone
from email.message import EmailMessage
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse


BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "webbuilder_auth.db"
HOST = "0.0.0.0"
PORT = 8080
PBKDF2_ITERATIONS = 210_000
SESSION_DAYS = 7
VERIFY_CODE_LEN = 6
VERIFY_TTL_MINUTES = 10
VERIFY_MAX_ATTEMPTS = 6
VERIFY_CHARSET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%ÖÜÇĞŞİ"
SMTP_HOST = os.getenv("SMTP_HOST", "")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER", "")
SMTP_PASS = os.getenv("SMTP_PASS", "")
SMTP_FROM = os.getenv("SMTP_FROM", SMTP_USER or "noreply@webbuilder.local")
DEV_SHOW_CODE_IN_API = os.getenv("DEV_SHOW_CODE_IN_API", "1") == "1"


def now_utc() -> datetime:
    return datetime.now(timezone.utc)


def init_db() -> None:
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ad TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                password_salt TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS sessions (
                token_hash TEXT PRIMARY KEY,
                user_id INTEGER NOT NULL,
                expires_at TEXT NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY(user_id) REFERENCES users(id)
            )
            """
        )
        conn.execute("CREATE INDEX IF NOT EXISTS idx_users_ad ON users(ad)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id)")
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS email_verifications (
                email TEXT PRIMARY KEY,
                ad TEXT NOT NULL,
                password_hash TEXT NOT NULL,
                password_salt TEXT NOT NULL,
                code_hash TEXT NOT NULL,
                expires_at TEXT NOT NULL,
                attempts_left INTEGER NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


def hash_password(password: str, salt_b64: str) -> str:
    salt = base64.b64decode(salt_b64.encode("utf-8"))
    digest = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        salt,
        PBKDF2_ITERATIONS,
        dklen=32,
    )
    return base64.b64encode(digest).decode("utf-8")


def new_password_record(password: str) -> tuple[str, str]:
    salt = secrets.token_bytes(16)
    salt_b64 = base64.b64encode(salt).decode("utf-8")
    return hash_password(password, salt_b64), salt_b64


def make_session_token() -> tuple[str, str]:
    raw = secrets.token_urlsafe(48)
    token_hash = hashlib.sha256(raw.encode("utf-8")).hexdigest()
    return raw, token_hash


def make_verification_code() -> str:
    return "".join(secrets.choice(VERIFY_CHARSET) for _ in range(VERIFY_CODE_LEN))


def hash_verification_code(email: str, code: str) -> str:
    src = f"{email.lower()}::{code}"
    return hashlib.sha256(src.encode("utf-8")).hexdigest()


def send_verification_email(to_email: str, code: str) -> bool:
    if not (SMTP_HOST and SMTP_USER and SMTP_PASS):
        print(f"[DEV] Verification code for {to_email}: {code}")
        return False
    msg = EmailMessage()
    msg["Subject"] = "WebBuilderpro dogrulama kodunuz"
    msg["From"] = SMTP_FROM
    msg["To"] = to_email
    msg.set_content(
        f"WebBuilderpro kayit kodunuz: {code}\n\n"
        f"Kod {VERIFY_TTL_MINUTES} dakika gecerlidir.\n"
        "Bu islemi siz yapmadiysaniz bu e-postayi yok sayin."
    )
    with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=15) as smtp:
        smtp.starttls()
        smtp.login(SMTP_USER, SMTP_PASS)
        smtp.send_message(msg)
    return True


def json_response(handler: "AppHandler", status: int, payload: dict) -> None:
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Content-Length", str(len(body)))
    handler.send_header("Access-Control-Allow-Origin", "*")
    handler.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
    handler.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
    handler.end_headers()
    handler.wfile.write(body)


class AppHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path: str) -> str:
        parsed_path = path.split("?", 1)[0].split("#", 1)[0].lstrip("/")
        
        # We search inside these folders to support organized structures seamlessly
        search_dirs = [
            BASE_DIR,
            BASE_DIR.parent,
            BASE_DIR / "login yazılımı",
            BASE_DIR / "ana menü yazılımı",
            BASE_DIR / "webbuilder yazılımı",
            BASE_DIR.parent / "login yazılımı",
            BASE_DIR.parent / "ana menü yazılımı",
            BASE_DIR.parent / "webbuilder yazılımı",
        ]
        
        if parsed_path:
            for d in search_dirs:
                candidate = (d / parsed_path).resolve()
                if candidate.is_file():
                    return str(candidate)
        
        return str((BASE_DIR / parsed_path).resolve())

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.end_headers()

    def do_GET(self) -> None:
        if self.path.startswith("/api/"):
            self.handle_api_get()
            return
        return super().do_GET()

    def do_POST(self) -> None:
        if self.path.startswith("/api/"):
            self.handle_api_post()
            return
        json_response(self, 404, {"ok": False, "message": "Endpoint bulunamadi"})

    def parse_json_body(self) -> dict:
        try:
            content_len = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(content_len)
            if not raw:
                return {}
            return json.loads(raw.decode("utf-8"))
        except Exception:
            return {}

    def get_bearer_token(self) -> str | None:
        auth = self.headers.get("Authorization", "")
        if auth.startswith("Bearer "):
            return auth[7:].strip()
        return None

    def get_user_from_token(self) -> dict | None:
        token = self.get_bearer_token()
        if not token:
            return None
        token_hash = hashlib.sha256(token.encode("utf-8")).hexdigest()
        with sqlite3.connect(DB_PATH) as conn:
            conn.row_factory = sqlite3.Row
            row = conn.execute(
                """
                SELECT u.id, u.ad, u.email, s.expires_at
                FROM sessions s
                JOIN users u ON u.id = s.user_id
                WHERE s.token_hash = ?
                """,
                (token_hash,),
            ).fetchone()
            if not row:
                return None
            expires = datetime.fromisoformat(row["expires_at"])
            if expires <= now_utc():
                conn.execute("DELETE FROM sessions WHERE token_hash = ?", (token_hash,))
                conn.commit()
                return None
            return {"id": row["id"], "ad": row["ad"], "email": row["email"], "token_hash": token_hash}

    def handle_api_get(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/api/me":
            user = self.get_user_from_token()
            if not user:
                return json_response(self, 401, {"ok": False, "message": "Oturum gecersiz"})
            return json_response(self, 200, {"ok": True, "user": {"ad": user["ad"], "email": user["email"]}})
        return json_response(self, 404, {"ok": False, "message": "Endpoint bulunamadi"})

    def handle_api_post(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/api/register/start":
            return self.api_register_start()
        if parsed.path == "/api/register/verify":
            return self.api_register_verify()
        if parsed.path == "/api/login":
            return self.api_login()
        if parsed.path == "/api/logout":
            return self.api_logout()
        return json_response(self, 404, {"ok": False, "message": "Endpoint bulunamadi"})

    def api_register_start(self) -> None:
        body = self.parse_json_body()
        ad = str(body.get("ad", "")).strip()
        email = str(body.get("email", "")).strip().lower()
        password = str(body.get("sifre", ""))
        if len(ad) < 2:
            return json_response(self, 400, {"ok": False, "message": "Ad en az 2 karakter olmali"})
        if "@" not in email or "." not in email:
            return json_response(self, 400, {"ok": False, "message": "Gecerli e-posta girin"})
        if len(password) < 6:
            return json_response(self, 400, {"ok": False, "message": "Sifre en az 6 karakter olmali"})

        with sqlite3.connect(DB_PATH) as conn:
            exists = conn.execute("SELECT 1 FROM users WHERE email = ?", (email,)).fetchone()
            if exists:
                return json_response(self, 409, {"ok": False, "message": "Bu e-posta zaten kayitli"})

        password_hash, password_salt = new_password_record(password)
        raw_code = make_verification_code()
        code_hash = hash_verification_code(email, raw_code)
        created = now_utc()
        expires = created + timedelta(minutes=VERIFY_TTL_MINUTES)

        with sqlite3.connect(DB_PATH) as conn:
            conn.execute(
                """
                INSERT INTO email_verifications(email, ad, password_hash, password_salt, code_hash, expires_at, attempts_left, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(email) DO UPDATE SET
                    ad=excluded.ad,
                    password_hash=excluded.password_hash,
                    password_salt=excluded.password_salt,
                    code_hash=excluded.code_hash,
                    expires_at=excluded.expires_at,
                    attempts_left=excluded.attempts_left,
                    created_at=excluded.created_at
                """,
                (
                    email,
                    ad,
                    password_hash,
                    password_salt,
                    code_hash,
                    expires.isoformat(),
                    VERIFY_MAX_ATTEMPTS,
                    created.isoformat(),
                ),
            )
            conn.commit()

        sent = False
        try:
            sent = send_verification_email(email, raw_code)
        except Exception:
            sent = False

        payload = {
            "ok": True,
            "message": "Dogrulama kodu gonderildi. E-postanizi kontrol edin.",
            "email": email,
            "sent": sent,
        }
        if DEV_SHOW_CODE_IN_API and not sent:
            payload["dev_code"] = raw_code
            payload["message"] = "SMTP yok: Kod gelistirme modunda olusturuldu."
        return json_response(self, 200, payload)

    def api_register_verify(self) -> None:
        body = self.parse_json_body()
        email = str(body.get("email", "")).strip().lower()
        code = str(body.get("code", "")).strip()
        if not email or len(code) != VERIFY_CODE_LEN:
            return json_response(self, 400, {"ok": False, "message": "E-posta ve 6 karakter kod gerekli"})

        with sqlite3.connect(DB_PATH) as conn:
            conn.row_factory = sqlite3.Row
            pending = conn.execute(
                """
                SELECT email, ad, password_hash, password_salt, code_hash, expires_at, attempts_left
                FROM email_verifications WHERE email = ?
                """,
                (email,),
            ).fetchone()
            if not pending:
                return json_response(self, 404, {"ok": False, "message": "Dogrulama istegi bulunamadi"})

            if datetime.fromisoformat(pending["expires_at"]) <= now_utc():
                conn.execute("DELETE FROM email_verifications WHERE email = ?", (email,))
                conn.commit()
                return json_response(self, 410, {"ok": False, "message": "Kod suresi doldu. Yeniden kod isteyin."})

            expected_hash = pending["code_hash"]
            incoming_hash = hash_verification_code(email, code)
            if not hmac.compare_digest(expected_hash, incoming_hash):
                left = max(0, int(pending["attempts_left"]) - 1)
                if left <= 0:
                    conn.execute("DELETE FROM email_verifications WHERE email = ?", (email,))
                else:
                    conn.execute("UPDATE email_verifications SET attempts_left = ? WHERE email = ?", (left, email))
                conn.commit()
                return json_response(self, 401, {"ok": False, "message": f"Kod hatali. Kalan deneme: {left}"})

            try:
                conn.execute(
                    """
                    INSERT INTO users(ad, email, password_hash, password_salt, created_at)
                    VALUES (?, ?, ?, ?, ?)
                    """,
                    (
                        pending["ad"],
                        pending["email"],
                        pending["password_hash"],
                        pending["password_salt"],
                        now_utc().isoformat(),
                    ),
                )
            except sqlite3.IntegrityError:
                conn.execute("DELETE FROM email_verifications WHERE email = ?", (email,))
                conn.commit()
                return json_response(self, 409, {"ok": False, "message": "Bu e-posta zaten kayitli"})

            conn.execute("DELETE FROM email_verifications WHERE email = ?", (email,))
            conn.commit()

        return json_response(self, 201, {"ok": True, "message": "E-posta dogrulandi, hesap olusturuldu"})

    def api_login(self) -> None:
        body = self.parse_json_body()
        ad = str(body.get("ad", "")).strip()
        password = str(body.get("sifre", ""))
        if not ad or not password:
            return json_response(self, 400, {"ok": False, "message": "Ad ve sifre gerekli"})

        with sqlite3.connect(DB_PATH) as conn:
            conn.row_factory = sqlite3.Row
            user = conn.execute(
                "SELECT id, ad, email, password_hash, password_salt FROM users WHERE lower(ad) = lower(?)",
                (ad,),
            ).fetchone()
            if not user:
                return json_response(self, 401, {"ok": False, "message": "Hatali giris"})

            computed = hash_password(password, user["password_salt"])
            if not hmac.compare_digest(computed, user["password_hash"]):
                return json_response(self, 401, {"ok": False, "message": "Hatali giris"})

            raw_token, token_hash = make_session_token()
            expires = (now_utc() + timedelta(days=SESSION_DAYS)).isoformat()
            conn.execute("DELETE FROM sessions WHERE user_id = ?", (user["id"],))
            conn.execute(
                "INSERT INTO sessions(token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)",
                (token_hash, user["id"], expires, now_utc().isoformat()),
            )
            conn.commit()

        return json_response(
            self,
            200,
            {
                "ok": True,
                "token": raw_token,
                "user": {"ad": user["ad"], "email": user["email"]},
            },
        )

    def api_logout(self) -> None:
        user = self.get_user_from_token()
        if not user:
            return json_response(self, 200, {"ok": True})
        with sqlite3.connect(DB_PATH) as conn:
            conn.execute("DELETE FROM sessions WHERE token_hash = ?", (user["token_hash"],))
            conn.commit()
        return json_response(self, 200, {"ok": True})


def main() -> None:
    import time
    init_db()
    while True:
        try:
            server = ThreadingHTTPServer((HOST, PORT), AppHandler)
            print(f"WebBuilder server running: http://{HOST}:{PORT}")
            server.serve_forever()
        except Exception as e:
            print(f"Server encounter: {e}. Reviving silently in 1 second...")
            time.sleep(1)


if __name__ == "__main__":
    main()
