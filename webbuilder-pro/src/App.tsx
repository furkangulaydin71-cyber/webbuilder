import React, { useState, useEffect, useRef } from "react";
import {
  Zap, Eye, Download, Package, Save, Trash2, Grid, Settings,
  Copy, ArrowUp, ArrowDown, Trash, Check, User, Plus, Code,
  Clock, Calendar, Link, Image as ImageIcon, Video, Sparkles, X, ChevronRight, RefreshCw,
  Volume2, VolumeX
} from "lucide-react";
import { BuilderComponent, ComponentItem, SavedProject } from "./types";
import { CATEGORIES, COMPONENT_LIST, getComponentTemplate } from "./componentsData";

export default function App() {
  // Audio Controller States
  const [clickVolume, setClickVolume] = useState<number>(() => {
    const stored = localStorage.getItem("wbc_click_vol");
    return stored !== null ? parseFloat(stored) : 0.4;
  });
  const [originalVolumeBeforeMute, setOriginalVolumeBeforeMute] = useState<number>(0.4);

  // Main State
  const [components, setComponents] = useState<BuilderComponent[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mode, setMode] = useState<"rgb" | "dark" | "light">("dark");
  const [glowOn, setGlowOn] = useState(true);
  const [snapOn, setSnapOn] = useState(false);
  const [gridSize, setGridSize] = useState(20);
  const [searchInput, setSearchInput] = useState("");
  
  // Custom Panels / Modals State
  const [tabOverlayOpen, setTabOverlayOpen] = useState(false);
  const [tabInputValue, setTabInputValue] = useState("");
  const [tabStatusText, setTabStatusText] = useState("Komutunuzu yazın ve Enter'a basın...");
  const [tabStatusColor, setTabStatusColor] = useState("text-cyan-400");
  const [tabProgress, setTabProgress] = useState(false);
  const [tabProgressBarWidth, setTabProgressBarWidth] = useState(0);

  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [customHTML, setCustomHTML] = useState(`<div class="p-12 text-center text-white rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600">
  <h2 class="text-3xl font-extrabold mb-3">Benim Özel Bileşenim ✨</h2>
  <p class="text-lg opacity-90">Sıfırdan kodla kendi şablonunu oluştur!</p>
</div>`);
  const [customName, setCustomName] = useState("");
  const [customList, setCustomList] = useState<{ id: string; name: string; html: string }[]>([]);

  const [saasModalOpen, setSaasModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<"starter" | "pro" | "enterprise">("starter");
  const [projects, setProjects] = useState<SavedProject[]>([]);
  const [notifications, setNotifications] = useState<{ id: number; msg: string; type?: string }[]>([]);
  
  // Profile settings
  const [username, setUsername] = useState("Kullanıcı");
  const [selectedEmoji, setSelectedEmoji] = useState("👤");
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Resize state
  const isResizing = useRef(false);
  const resizeDir = useRef<string | null>(null);
  const resizeStartPos = useRef({ x: 0, y: 0 });
  const resizeStartSize = useRef({ w: 0, h: 0 });
  
  // Active timing states
  const [liveClocks, setLiveClocks] = useState<Record<string, string>>({});
  const [countdowns, setCountdowns] = useState<Record<string, string>>({});
  
  // Multi-step Turkish macro state tracker
  const macroStepRef = useRef<number>(0);
  const macroComponentsRef = useRef<{ textId?: string; countdownId?: string; imageId?: string }>({});

  const notify = (msg: string, type: "success" | "err" | "info" = "success") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, msg, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3000);
  };

  const loadDefaultTemplate = (forceConfirm = true) => {
    if (!forceConfirm || confirm("⚠️ Mevcut tuvaliniz sıfırlanacak ve örnek tam şablon yüklenecektir. Emin misiniz?")) {
      const now = new Date();
      const end = new Date(now.getTime() + 1000 * 60 * 60 * 24 * 7); // 7 gün sonrası
      const defaults: BuilderComponent[] = [
        {
          id: "init_navbar",
          type: "navbar",
          htmlContent: getComponentTemplate("navbar"),
          style: { width: "100%", paddingTop: "10px", paddingBottom: "10px" },
          customProps: {}
        },
        {
          id: "init_saashero",
          type: "saashero",
          htmlContent: getComponentTemplate("saashero"),
          style: { width: "100%", paddingTop: "20px", paddingBottom: "20px" },
          customProps: {}
        },
        {
          id: "init_countdown",
          type: "countdown",
          htmlContent: "",
          style: { width: "100%", paddingTop: "20px", paddingBottom: "20px", backgroundColor: "#111", color: "#fff", borderRadius: "16px" },
          customProps: {
            startDateTime: now.toISOString(),
            endDateTime: end.toISOString(),
            countdownActive: true
          }
        },
        {
          id: "init_liveclock",
          type: "liveclock",
          htmlContent: "",
          style: { width: "100%", paddingTop: "25px", paddingBottom: "25px", backgroundColor: "#1a1a1a", color: "#fff", borderRadius: "12px" },
          customProps: {
            liveClockActive: true
          }
        },
        {
          id: "init_features",
          type: "features",
          htmlContent: getComponentTemplate("features"),
          style: { width: "100%", paddingTop: "20px", paddingBottom: "20px" },
          customProps: {}
        },
        {
          id: "init_testimonials",
          type: "testimonials",
          htmlContent: getComponentTemplate("testimonials"),
          style: { width: "100%", paddingTop: "20px", paddingBottom: "20px" },
          customProps: {}
        },
        {
          id: "init_contact",
          type: "contact",
          htmlContent: getComponentTemplate("contact"),
          style: { width: "100%", paddingTop: "25px", paddingBottom: "25px" },
          customProps: {}
        },
        {
          id: "init_footer",
          type: "footer",
          htmlContent: getComponentTemplate("footer"),
          style: { width: "100%", paddingTop: "15px", paddingBottom: "15px" },
          customProps: {}
        }
      ];
      setComponents(defaults);
      setSelectedId(null);
      notify("✨ Örnek tam şablon başarıyla yüklendi!");
    }
  };

  // Global Authentication and Email Verification Compliance Check
  useEffect(() => {
    const token = localStorage.getItem("wb_token");
    if (!token) {
      window.location.href = "login.html";
      return;
    }

    let apiBase = "";
    const savedServer = localStorage.getItem("wb_server_url");
    if (savedServer) {
      apiBase = savedServer.replace(/\/$/, "");
    } else {
      const host = window.location.hostname;
      const isAiStudioSandbox = host.includes("run.app") || host.includes("googleusercontent.com") || host.includes("aistudio");
      if (isAiStudioSandbox) {
        apiBase = "";
      } else {
        apiBase = "http://127.0.0.1:8080";
      }
    }

    // Verify token with Python authentication backend
    fetch(apiBase + "/api/me", {
      method: "GET",
      headers: {
        "Authorization": "Bearer " + token,
        "Accept": "application/json"
      }
    })
    .then((res) => {
      if (!res.ok) {
        throw new Error("Oturum geçersiz");
      }
      return res.json();
    })
    .then((data) => {
      if (data.ok && data.user) {
        setUsername(data.user.ad);
        localStorage.setItem("wb_loggedIn", JSON.stringify(data.user));
      } else {
        throw new Error("Invalid response");
      }
    })
    .catch((err) => {
      console.warn("Backend authentication failed or is offline. Clearing session:", err);
      localStorage.removeItem("wb_token");
      localStorage.removeItem("wb_loggedIn");
      window.location.href = "login.html";
    });
  }, []);

  // Load custom components list from localStorage on startup
  useEffect(() => {
    try {
      const stored = localStorage.getItem("wbc_react");
      if (stored) setCustomList(JSON.parse(stored));
      
      const storedProjects = localStorage.getItem("saved_projects_react");
      if (storedProjects) setProjects(JSON.parse(storedProjects));
      
      const storedAutosave = localStorage.getItem("wbas_react");
      if (storedAutosave) {
        const parsed = JSON.parse(storedAutosave);
        setComponents(parsed.components || []);
        if (parsed.mode) setMode(parsed.mode);
        if (parsed.glowOn !== undefined) setGlowOn(parsed.glowOn);
        if (parsed.snapOn !== undefined) setSnapOn(parsed.snapOn);
        if (parsed.gridSize) setGridSize(parsed.gridSize);
      } else {
        // First load empty or not set - load the fully-interactive defaults automatically!
        loadDefaultTemplate(false);
      }

      const storedProfile = localStorage.getItem("wb_profile_react");
      if (storedProfile) {
        const parsed = JSON.parse(storedProfile);
        if (parsed.username) setUsername(parsed.username);
        if (parsed.selectedEmoji) setSelectedEmoji(parsed.selectedEmoji);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Autosave when components change
  useEffect(() => {
    if (components.length > 0) {
      localStorage.setItem("wbas_react", JSON.stringify({
        components,
        mode,
        glowOn,
        snapOn,
        gridSize
      }));
    }
  }, [components, mode, glowOn, snapOn, gridSize]);

  // Sync clickVolume to localStorage
  useEffect(() => {
    localStorage.setItem("wbc_click_vol", clickVolume.toString());
  }, [clickVolume]);

  // Global Click Listener for click sound
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      if (clickVolume > 0) {
        const audio = new Audio("tiklama.mp3");
        audio.volume = clickVolume;
        audio.play().catch(() => {});
      }
    };
    window.addEventListener("click", handleGlobalClick);
    return () => window.removeEventListener("click", handleGlobalClick);
  }, [clickVolume]);

  // Handle Tab key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        const target = e.target as HTMLElement;
        const tag = target.tagName.toLowerCase();
        if (tag === "input" || tag === "textarea" || target.isContentEditable) return;
        
        e.preventDefault();
        setTabOverlayOpen(true);
      }
      if (e.key === "Escape") {
        setTabOverlayOpen(false);
        setCustomModalOpen(false);
        setSaasModalOpen(false);
        setSettingsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Live Timer Interval (every 1s)
  useEffect(() => {
    const timer = setInterval(() => {
      // Update Live Clocks
      const timeStr = new Date().toLocaleTimeString("tr-TR");
      setLiveClocks((prev) => {
        const next: Record<string, string> = {};
        components.forEach((c) => {
          if (c.type === "liveclock" && c.customProps.liveClockActive !== false) {
            next[c.id] = timeStr;
          }
        });
        return next;
      });

      // Update Countdowns
      setCountdowns((prev) => {
        const next: Record<string, string> = {};
        components.forEach((c) => {
          if (c.type === "countdown") {
            const start = new Date(c.customProps.startDateTime || new Date().toISOString());
            const end = new Date(c.customProps.endDateTime || new Date(Date.now() + 60000).toISOString());
            const now = new Date();
            
            if (now < start) {
              next[c.id] = "Henüz başlamadı";
            } else {
              const diff = end.getTime() - now.getTime();
              if (diff <= 0) {
                next[c.id] = "Süre doldu";
                
                // Trigger hidden image macro logic if applicable for this specific sequence
                if (c.customProps.countdownActive && c.id === macroComponentsRef.current.countdownId && macroStepRef.current === 1) {
                  // Move to step 2: Countdown ended, make image appear
                  macroStepRef.current = 2;
                  
                  setComponents((prevComps) => 
                    prevComps.map((comp) => {
                      if (comp.id === macroComponentsRef.current.imageId) {
                        return {
                          ...comp,
                          customProps: {
                            ...comp.customProps,
                            imageHidden: false,
                            imageOpacity: 100
                          }
                        };
                      }
                      return comp;
                    })
                  );
                  notify("⏱️ Geri sayım bitti! Resim bileşeni beliriyor...", "info");
                  
                  // Trigger step 3: 2 seconds after the image appears, append the SaaS Hero underneath
                  setTimeout(() => {
                    const heroId = "comp_" + Date.now();
                    const newHero: BuilderComponent = {
                      id: heroId,
                      type: "saashero",
                      htmlContent: getComponentTemplate("saashero"),
                      style: {},
                      customProps: {}
                    };
                    
                    setComponents((prevComps) => {
                      // Insert new hero component right after the image component
                      const idx = prevComps.findIndex((cp) => cp.id === macroComponentsRef.current.imageId);
                      if (idx !== -1) {
                        const newComps = [...prevComps];
                        newComps.splice(idx + 1, 0, newHero);
                        return newComps;
                      }
                      return [...prevComps, newHero];
                    });
                    
                    notify("🚀 Resim bileseni belirdikten 2 saniye sonra SaaS Hero şablonu eklendi!", "success");
                    macroStepRef.current = 3; // Finished
                  }, 2000);
                }
              } else {
                const days = Math.floor(diff / 86400000);
                const hours = Math.floor((diff % 86400000) / 3600000);
                const minutes = Math.floor((diff % 3600000) / 60000);
                const seconds = Math.floor((diff % 60000) / 1000);
                next[c.id] = `${String(days).padStart(2, "0")} : ${String(hours).padStart(2, "0")} : ${String(minutes).padStart(2, "0")} : ${String(seconds).padStart(2, "0")}`;
              }
            }
          }
        });
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [components]);

  /* ──────────────────────────────────────────────────
     ADD / DELETE / DUPLICATE / REORDER
  ─────────────────────────────────────────────────── */
  const addComponent = (type: string, insertAfterId?: string) => {
    const id = "comp_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4);
    const template = getComponentTemplate(type);

    const newComp: BuilderComponent = {
      id,
      type,
      htmlContent: template,
      style: {
        width: "100%",
        paddingTop: "20px",
        paddingBottom: "20px",
        opacity: "1",
        transition: "all 0.3s ease"
      },
      customProps: {
        imageHidden: type === "image" ? false : undefined,
        imageUrl: type === "image" ? "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=500&fit=crop" : undefined,
        imageOpacity: 100,
        imageBlur: 0,
        imageContrast: 100,
        imageBrightness: 100,
        scale: 100,
        rotate: 0
      }
    };

    setComponents((prev) => {
      if (insertAfterId) {
        const index = prev.findIndex((c) => c.id === insertAfterId);
        if (index !== -1) {
          const match = [...prev];
          match.splice(index + 1, 0, newComp);
          return match;
        }
      }
      return [...prev, newComp];
    });

    setSelectedId(id);
    notify(`✅ ${type.toUpperCase()} bileşeni eklendi.`);
  };

  const duplicateComponent = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const sourceIdx = components.findIndex((c) => c.id === id);
    if (sourceIdx === -1) return;
    const source = components[sourceIdx];

    const copyId = "comp_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4);
    const copy: BuilderComponent = {
      ...source,
      id: copyId,
      style: { ...source.style },
      customProps: { ...source.customProps }
    };

    setComponents((prev) => {
      const next = [...prev];
      next.splice(sourceIdx + 1, 0, copy);
      return next;
    });
    setSelectedId(copyId);
    notify("📋 Bileşen kopyalandı.");
  };

  const deleteComponent = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setComponents((prev) => prev.filter((c) => c.id !== id));
    if (selectedId === id) setSelectedId(null);
    notify("🗑️ Bileşen silindi.", "err");
  };

  const moveComponent = (id: string, dir: "up" | "down", e: React.MouseEvent) => {
    e.stopPropagation();
    const idx = components.findIndex((c) => c.id === id);
    if (idx === -1) return;
    if (dir === "up" && idx === 0) return;
    if (dir === "down" && idx === components.length - 1) return;

    const targetIdx = dir === "up" ? idx - 1 : idx + 1;
    setComponents((prev) => {
      const next = [...prev];
      const temp = next[idx];
      next[idx] = next[targetIdx];
      next[targetIdx] = temp;
      return next;
    });
  };

  // Convert HTML elements into live React versions when rendering inside Canvas
  const renderInteractiveComponent = (comp: BuilderComponent) => {
    // If it's a hidden image due to countdown sequence, render with display: none or opacity 0
    if (comp.type === "image" && comp.customProps.imageHidden) {
      return (
        <div className="p-4 text-center text-zinc-500 bg-zinc-950/20 border border-dashed border-zinc-800 rounded-2xl">
          🔒 Görsel (Geri sayım bittiğinde birden belirecek)
        </div>
      );
    }

    if (comp.type === "liveclock") {
      return (
        <div style={{
          backgroundColor: comp.style.backgroundColor || "#111",
          color: comp.style.color || "#fff",
          padding: comp.style.paddingTop || "30px",
          borderRadius: comp.style.borderRadius || "12px",
          textAlign: "center"
        }} className="font-sans shadow-md border border-zinc-800">
          <div className="text-xs text-zinc-400 uppercase tracking-widest mb-1">Dinamik Canlı Saat</div>
          <div className="text-4xl sm:text-5xl font-extrabold tracking-widest text-cyan-400">
            {liveClocks[comp.id] || new Date().toLocaleTimeString("tr-TR")}
          </div>
        </div>
      );
    }

    if (comp.type === "countdown") {
      const textVal = countdowns[comp.id] || "00 : 00 : 00 : 00";
      return (
        <div style={{
          backgroundColor: comp.style.backgroundColor || "#1f2937",
          color: comp.style.color || "#fff",
          padding: comp.style.paddingTop || "30px",
          borderRadius: comp.style.borderRadius || "12px",
          textAlign: "center"
        }} className="font-sans border border-zinc-800 shadow-md">
          <div className="text-xs text-zinc-400 uppercase tracking-widest mb-2 font-bold select-none">Kampanya Sona Eriyor!</div>
          <div className="text-3xl sm:text-4xl font-black text-amber-400 font-mono tracking-widest">
            {textVal}
          </div>
          {comp.id === macroComponentsRef.current.countdownId && macroStepRef.current === 1 && (
            <div className="text-[10px] text-violet-400 mt-2 animate-pulse select-none">
              ⏳ Macro aktif: Süre dolunca görsel belirecektir!
            </div>
          )}
        </div>
      );
    }

    if (comp.type === "image") {
      const filterStr = `blur(${comp.customProps.imageBlur || 0}px) brightness(${comp.customProps.imageBrightness || 100}%) contrast(${comp.customProps.imageContrast || 100}%)`;
      return (
        <div className="image py-8 text-center bg-white border border-zinc-200 rounded-2xl flex items-center justify-center p-4">
          <img
            src={comp.customProps.imageUrl || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=500&fit=crop"}
            className="rounded-xl max-w-full h-auto shadow-lg max-h-[400px] object-cover transition-all duration-700"
            style={{ filter: filterStr, opacity: (comp.customProps.imageOpacity || 100) / 100 }}
            alt="Bileşen Görseli"
          />
        </div>
      );
    }

    // Default static rendering via dangerouslySetInnerHTML
    return (
      <div 
        dangerouslySetInnerHTML={{ __html: comp.htmlContent }} 
        style={{
          transform: `scale(${(comp.customProps.scale || 100) / 100}) rotate(${comp.customProps.rotate || 0}deg)`,
          transition: "transform 0.3s ease"
        }}
      />
    );
  };

  /* ──────────────────────────────────────────────────
     TAB COMMAND MODE PARSING (DİYORSUN HEMMEN YAPIYOR)
  ─────────────────────────────────────────────────── */
  const runTabCommand = async () => {
    const query = tabInputValue.trim();
    if (!query) {
      setTabStatusText("⚠️ Komut boş olamaz!");
      setTabStatusColor("text-red-400");
      return;
    }

    setTabProgress(true);
    setTabProgressBarWidth(10);
    setTabStatusText("⚙️ Komut analiz ediliyor...");
    setTabStatusColor("text-indigo-400");

    // Standard sequence requested by user check:
    // "İlk önce şu bileşeni koy ve Geri sayım bileşeni Metinlerin altına koy geri sayım bileşeni XXXXXX tarihinde başlayıp XXXXXX tarihinde bitsin ve bitincede Resim bileşeni birden belirsin. Resim bileşeni belirdikten 2 saniye sonra Şu şablonu onun altına koy"
    const containsSelfMacro = query.toLowerCase().includes("geri sayım") && query.toLowerCase().includes("resim") && query.toLowerCase().includes("2 saniye sonra");

    await new Promise((resolve) => setTimeout(resolve, 800));
    setTabProgressBarWidth(40);

    if (containsSelfMacro) {
      setTabStatusText("🧬 Özel Senaryo Algılandı! Tasarlanıyor...");
      setTabStatusColor("text-fuchsia-400");
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setTabProgressBarWidth(80);

      const textId = "macro_text_" + Date.now();
      const countdownId = "macro_countdown_" + Date.now();
      const imageId = "macro_image_" + Date.now();

      macroComponentsRef.current = { textId, countdownId, imageId };
      macroStepRef.current = 1; // Stage 1 starting: countdown active

      // 1. First add the Text ("metin") block
      const textBlock: BuilderComponent = {
        id: textId,
        type: "text",
        htmlContent: `<div class="text py-12 px-8 bg-zinc-950 text-white rounded-2xl border border-zinc-800 text-center">
          <h3 class="text-3xl font-black bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent mb-3">Harika Ürün Tanıtımı 🚀</h3>
          <p class="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto">Size özel lansman fırsatları çok yakında başlıyor. Geri sayım bittiğinde sınırlı sürüm sürprizimiz burada belirecektir!</p>
        </div>`,
        style: {},
        customProps: {}
      };

      // 2. Add the Countdown component (Starts now, ends in 5 seconds for visual and impressive demo!)
      const now = new Date();
      const end = new Date(now.getTime() + 5000); // 5 sec campaign for immediate testing!
      const countdownBlock: BuilderComponent = {
        id: countdownId,
        type: "countdown",
        htmlContent: "", 
        style: {
          backgroundColor: "#111",
          color: "#fff",
          borderRadius: "16px"
        },
        customProps: {
          startDateTime: now.toISOString(),
          endDateTime: end.toISOString(),
          countdownActive: true
        }
      };

      // 3. Add the Hidden Image block below it
      const imageBlock: BuilderComponent = {
        id: imageId,
        type: "image",
        htmlContent: "",
        style: {
          opacity: "0",
          transition: "all 0.8s ease"
        },
        customProps: {
          imageHidden: true,
          imageOpacity: 0,
          imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=500&fit=crop"
        }
      };

      setComponents([textBlock, countdownBlock, imageBlock]);
      
      setTabProgressBarWidth(100);
      setTabStatusText("✅ Senaryo başlatıldı! Geri sayım bitince tetiklemeler çalışacaktır.");
      setTabStatusColor("text-emerald-400");
      
      notify("⏱️ 5 Saniyelik geri sayım, hidden görsel ve zaman ayarlı şablon akışı kuruldu!", "success");
      
      setTimeout(() => {
        setTabOverlayOpen(false);
        setTabProgress(false);
        setTabProgressBarWidth(0);
        setTabInputValue("");
      }, 1500);

    } else {
      // General custom layout matching from command string
      setTabStatusText("🧠 Genel mizaç analiz ediliyor...");
      setTabStatusColor("text-cyan-400");
      await new Promise((resolve) => setTimeout(resolve, 600));
      
      const lower = query.toLowerCase();
      const parts = lower.split(/,| ve | ve de | sonra | altına | ekle/g).map(p => p.trim()).filter(Boolean);
      const compsToAdd: string[] = [];
      const numWords: Record<string, number> = {
        "bir": 1, "tek": 1, "iki": 2, "üç": 3, "uc": 3, "dört": 4, "dort": 4, "beş": 5, "bes": 5,
        "altı": 6, "alti": 6, "yedi": 7, "sekiz": 8, "dokuz": 9, "on": 10
      };

      parts.forEach((part) => {
        let matchedType: string | null = null;
        if (part.includes("navbar") || part.includes("menü") || part.includes("menu")) matchedType = "navbar";
        else if (part.includes("saas") || part.includes("hero") || part.includes("başlık") || part.includes("baslik")) matchedType = "saashero";
        else if (part.includes("fiyat") || part.includes("ücret") || part.includes("ucret") || part.includes("pricing")) matchedType = "pricing";
        else if (part.includes("özellik") || part.includes("ozellik") || part.includes("feature")) matchedType = "features";
        else if (part.includes("referans") || part.includes("yorum") || part.includes("müşteri") || part.includes("musteri") || part.includes("testimonial")) matchedType = "testimonials";
        else if (part.includes("iletisim") || part.includes("iletişim") || part.includes("form") || part.includes("contact")) matchedType = "contact";
        else if (part.includes("geri sayım") || part.includes("gerisayim") || part.includes("countdown")) matchedType = "countdown";
        else if (part.includes("sayaç") || part.includes("sayac") || part.includes("saat") || part.includes("liveclock") || part.includes("clock")) matchedType = "liveclock";
        else if (part.includes("footer") || part.includes("alt bilgi") || part.includes("altbilgi")) matchedType = "footer";
        else if (part.includes("resim") || part.includes("görsel") || part.includes("gorsel") || part.includes("image") || part.includes("foto")) matchedType = "image";
        else if (part.includes("text") || part.includes("metin") || part.includes("yazı") || part.includes("yazi")) matchedType = "text";

        if (matchedType) {
          let count = 1;
          const digitMatch = part.match(/\d+/);
          if (digitMatch) {
            count = parseInt(digitMatch[0], 10);
          } else {
            for (const [word, val] of Object.entries(numWords)) {
              if (part.includes(word)) {
                count = val;
                break;
              }
            }
          }
          count = Math.min(Math.max(count, 1), 20); // sanity guard limit
          for (let i = 0; i < count; i++) {
            compsToAdd.push(matchedType);
          }
        }
      });

      if (compsToAdd.length > 0) {
        setTabProgressBarWidth(80);
        setTabStatusText(`📦 ${compsToAdd.length} bileşen algılandı, yerleştiriliyor...`);
        setTabStatusColor("text-yellow-400");
        
        const newComps: BuilderComponent[] = [...components];
        compsToAdd.forEach((type) => {
          const id = "comp_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4);
          newComps.push({
            id,
            type,
            htmlContent: getComponentTemplate(type),
            style: { width: "100%" },
            customProps: {}
          });
        });
        
        setComponents(newComps);
        setTabProgressBarWidth(100);
        setTabStatusText("✅ Başarıyla yerleştirildi!");
        setTabStatusColor("text-emerald-400");
        notify(`✅ ${compsToAdd.length} bileşen hızlı komutla eklendi.`, "success");
        
        setTimeout(() => {
          setTabOverlayOpen(false);
          setTabProgress(false);
          setTabProgressBarWidth(0);
          setTabInputValue("");
        }, 1200);
      } else {
        setTabProgress(false);
        setTabStatusText("❌ Anlaşılamadı. Farklı kelimelerle deneyin, örn: 'Navbar ekle ve altına Fiyatlandırma koy.'");
        setTabStatusColor("text-red-400");
      }
    }
  };

  /* ──────────────────────────────────────────────────
     CUSTOM USER COMPONENTS CREATION
  ─────────────────────────────────────────────────── */
  const saveCustomComponent = () => {
    const name = customName.trim();
    if (!name) {
      notify("⚠️ Lütfen bileşene bir isim verin.", "err");
      return;
    }
    const id = "custom_" + Date.now();
    const item = { id, name, html: customHTML };
    const nextList = [...customList, item];
    setCustomList(nextList);
    localStorage.setItem("wbc_react", JSON.stringify(nextList));
    setCustomName("");
    setCustomModalOpen(false);
    notify("✨ Özel bileşeniniz listenize kaydedildi!");
  };

  const deleteCustomComponent = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const nextList = customList.filter((c) => c.id !== id);
    setCustomList(nextList);
    localStorage.setItem("wbc_react", JSON.stringify(nextList));
    notify("🗑️ Özel bileşen silindi.", "err");
  };

  /* ──────────────────────────────────────────────────
     EXPORT HTML / PROJECTS / GENERAL SETTINGS
  ─────────────────────────────────────────────────── */
  const getCompiledHTML = () => {
    let output = "";
    components.forEach((c) => {
      let html = c.htmlContent;
      if (c.type === "countdown") {
        html = `
        <div class="countdown py-8 px-6 bg-zinc-900 text-white text-center rounded-xl border border-zinc-800" data-role="countdown" id="${c.id}" data-start="${c.customProps.startDateTime || ''}" data-end="${c.customProps.endDateTime || ''}" data-active="${c.customProps.countdownActive ? 'true' : 'false'}">
          <h5 class="text-xs text-zinc-500 uppercase tracking-widest mb-2 font-bold tracking-wider">Kampanya Sona Eriyor!</h5>
          <div class="countdown-value text-3xl sm:text-4xl font-black text-amber-400 font-mono tracking-widest" data-role="countdown-value">
            00 : 00 : 00 : 00
          </div>
        </div>`;
      } else if (c.type === "liveclock") {
        html = `
        <div class="liveclock py-8 px-6 bg-zinc-950 text-white text-center rounded-xl border border-zinc-800" data-role="liveclock" id="${c.id}">
          <h5 class="text-xs text-zinc-500 uppercase tracking-widest mb-1">Anlık Zaman</h5>
          <div class="live-clock-value text-4xl sm:text-5xl font-extrabold tracking-widest text-cyan-400" data-role="clock-value">
            ${liveClocks[c.id] || new Date().toLocaleTimeString("tr-TR")}
          </div>
        </div>`;
      } else if (c.type === "image") {
        const filterStr = `blur(${c.customProps.imageBlur || 0}px) brightness(${c.customProps.imageBrightness || 100}%) contrast(${c.customProps.imageContrast || 100}%)`;
        html = `
        <div class="image py-8 text-center bg-white border border-zinc-200 rounded-2xl flex items-center justify-center p-4">
          <img src="${c.customProps.imageUrl || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=500&fit=crop'}"
               class="rounded-xl max-w-full h-auto shadow-lg max-h-[400px] object-cover transition-all duration-700"
               style="filter: ${filterStr}; opacity: ${(c.customProps.imageOpacity || 100) / 100}; ${c.customProps.imageHidden ? 'display: none;' : ''}"
               alt="Bileşen Görseli"/>
        </div>`;
      }

      // Compile design-panel custom style layout values
      const wrapperStyle = `padding-top: ${c.style?.paddingTop || '20px'}; padding-bottom: ${c.style?.paddingBottom || '20px'}; opacity: ${c.style?.opacity || '1'}; transform: scale(${(c.customProps?.scale || 100) / 100}) rotate(${c.customProps?.rotate || 0}deg); transition: transform 0.3s ease;`;

      output += `\n<!-- Bileşen: ${c.type} (${c.id}) -->\n<div class="w-full" style="${wrapperStyle}">${html}</div>\n`;
    });
    return output;
  };

  const saveProject = () => {
    const name = prompt("💾 Projenize bir isim verin:", "Proje_" + new Date().toLocaleDateString("tr-TR"));
    if (!name) return;

    const nextProjects: SavedProject[] = [
      ...projects,
      {
        name,
        timestamp: Date.now(),
        components,
        dateString: new Date().toLocaleString("tr-TR")
      }
    ];

    setProjects(nextProjects);
    localStorage.setItem("saved_projects_react", JSON.stringify(nextProjects));
    notify(`💾 "${name}" adlı proje yerel belleğe kaydedildi.`);
  };

  const loadProject = (index: number) => {
    if (confirm("⚠️ Yüklemek istediğinize emin misiniz? Mevcut şablonlar sıfırlanacaktır.")) {
      setComponents(projects[index].components);
      notify(`📂 "${projects[index].name}" projesi yüklendi.`);
    }
  };

  const deleteProject = (index: number) => {
    if (confirm("🗑️ Bu projeyi silmek istediğinize emin misiniz?")) {
      const next = projects.filter((_, i) => i !== index);
      setProjects(next);
      localStorage.setItem("saved_projects_react", JSON.stringify(next));
      notify("Proje silindi.", "err");
    }
  };

  const downloadHTMLFile = () => {
    const isRgb = mode !== "light";
    const compiled = `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Önizleme - WebBuilder Pro</title>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700;800;900&family=Playfair+Display:wght@400;700;900&family=Orbitron:wght@400;700&family=Inter:wght@300;400;600;700;800;900&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'Montserrat', 'sans-serif'],
          }
        }
      }
    }
  </script>
  <style>
    @keyframes rgbBackground {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes rgbGlow {
      0%, 100% {
        border-color: rgba(168, 85, 247, 0.45);
        box-shadow: 0 0 15px rgba(124, 58, 237, 0.2), inset 0 0 15px rgba(124, 58, 237, 0.1);
      }
      33% {
        border-color: rgba(6, 182, 212, 0.45);
        box-shadow: 0 0 15px rgba(6, 182, 212, 0.2), inset 0 0 15px rgba(6, 182, 212, 0.1);
      }
      66% {
        border-color: rgba(244, 63, 94, 0.45);
        box-shadow: 0 0 15px rgba(244, 63, 94, 0.2), inset 0 0 15px rgba(244, 63, 94, 0.1);
      }
    }

    body {
      background: ${isRgb ? 'linear-gradient(135deg, #ff0000, #ff7f00, #ffff00, #00ff00, #00ffff, #0000ff, #8b00ff, #ff00ff, #ff0000)' : '#f9fafb'} !important;
      color: ${isRgb ? '#f4f4f5' : '#09090b'} !important;
      font-family: 'Inter', 'Montserrat', sans-serif;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: center;
      ${isRgb ? 'background-size: 400% 400% !important; animation: rgbBackground 5s linear infinite !important;' : ''}
    }

    /* Override standard template blocks for dynamic multi-phase, staggered RGB offset gradients block layouts */
    .saas-hero,
    .testimonials,
    .tech-hero,
    .barbershop,
    .gym,
    .video,
    .liveclock,
    .countdown,
    .videoplayer,
    .testimonialcarousel,
    .typewritertext {
      background: linear-gradient(220deg, #ff00ff, #ff0022, #eeff00, #00ff33, #00ffff, #0011ff, #aa00ff, #ff00ff) !important;
      background-size: 400% 400% !important;
      border-width: 2.5px !important;
      border-style: solid !important;
      animation: rgbGlow 2.5s infinite ease-in-out, rgbBackground 2.8s linear infinite !important;
      animation-delay: 0s, -1.5s !important;
      border-color: rgba(255, 0, 255, 0.8) !important;
      box-shadow: 0 0 18px rgba(124, 58, 237, 0.35) !important;
    }

    /* Input focus colors setup */
    input, textarea, select {
      background: linear-gradient(315deg, rgba(255,0,85,0.4), rgba(255,204,0,0.4), rgba(0,255,204,0.4), rgba(153,0,255,0.4)) !important;
      background-size: 400% 400% !important;
      animation: rgbBackground 2s linear infinite !important;
      border-color: rgba(255, 255, 255, 0.8) !important;
      color: white !important;
      text-shadow: 0 1px 3px rgba(0,0,0,0.8);
    }
  </style>
</head>
<body class="p-4 sm:p-8">
  <div class="w-full max-w-4xl mx-auto space-y-6">
    ${getCompiledHTML()}
  </div>

  <script>
    // 🕐 Live clocks helper function
    function updateLiveClocks() {
      const clocks = document.querySelectorAll('[data-role="liveclock"]');
      const timeStr = new Date().toLocaleTimeString('tr-TR');
      clocks.forEach(clock => {
        const valEl = clock.querySelector('.live-clock-value');
        if (valEl) {
          valEl.textContent = timeStr;
        }
      });
    }

    // ⏳ Countdown timers helper function with seamless macro flow
    function updateCountdowns() {
      const countdowns = document.querySelectorAll('[data-role="countdown"]');
      const now = new Date();
      
      countdowns.forEach(cd => {
        const startStr = cd.getAttribute('data-start');
        const endStr = cd.getAttribute('data-end');
        const valEl = cd.querySelector('.countdown-value');
        
        if (!valEl) return;
        
        if (!endStr) {
          valEl.textContent = "00 : 00 : 00 : 00";
          return;
        }
        
        const start = startStr ? new Date(startStr) : new Date();
        const end = new Date(endStr);
        
        if (now < start) {
          valEl.textContent = "Henüz başlamadı";
        } else {
          const diff = end.getTime() - now.getTime();
          if (diff <= 0) {
            valEl.textContent = "Süre doldu";
            
            // Seamlessly trigger any hidden image component macro as soon as countdown expires!
            const hiddenImgs = document.querySelectorAll('img');
            hiddenImgs.forEach(img => {
              if (img.style.display === 'none') {
                img.style.display = 'block';
                img.style.opacity = '1';
              }
            });
          } else {
            const days = Math.floor(diff / 86400000);
            const hours = Math.floor((diff % 86400000) / 3600000);
            const minutes = Math.floor((diff % 3600000) / 60000);
            const seconds = Math.floor((diff % 60000) / 1000);
            valEl.textContent = \`\${String(days).padStart(2, "0")} : \${String(hours).padStart(2, "0")} : \${String(minutes).padStart(2, "0")} : \${String(seconds).padStart(2, "0")}\`;
          }
        }
      });
    }

    // Initialize triggers
    setInterval(() => {
      updateLiveClocks();
      updateCountdowns();
    }, 1000);

    // Initial first ticks
    updateLiveClocks();
    updateCountdowns();
  </script>
</body>
</html>`;

    const blob = new Blob([compiled], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "proje.html";
    link.click();
    URL.revokeObjectURL(url);
    notify("📥 Web sitesi tek parça halinde ('proje.html') indirildi.");
  };

  /* ──────────────────────────────────────────────────
     PROPERTIES PANEL CONTROL CHANGERS
  ─────────────────────────────────────────────────── */
  const updateSelectedStyle = (prop: string, val: any) => {
    if (!selectedId) return;
    setComponents((prev) =>
      prev.map((c) => {
        if (c.id === selectedId) {
          return {
            ...c,
            style: {
              ...c.style,
              [prop]: val
            }
          };
        }
        return c;
      })
    );
  };

  const updateSelectedCustomProp = (prop: string, val: any) => {
    if (!selectedId) return;
    setComponents((prev) =>
      prev.map((c) => {
        if (c.id === selectedId) {
          return {
            ...c,
            customProps: {
              ...c.customProps,
              [prop]: val
            }
          };
        }
        return c;
      })
    );
  };

  const selectedComp = components.find((c) => c.id === selectedId);

  return (
    <div className={`app-container flex h-screen font-sans ${mode === "dark" ? "bg-zinc-900 text-white mode-dark" : mode === "light" ? "bg-zinc-50 text-zinc-950 mode-light" : "rgb-gradient-bg text-white mode-rgb"}`}>
      
      {/* ──────────────────────────────────────────────────
         FAR LEFT AUDIO AND PANEL STRIP (ALWAYS PERSISTENT)
      ─────────────────────────────────────────────────── */}
      <div className="w-[64px] flex-shrink-0 bg-zinc-950 border-r border-zinc-900 flex flex-col items-center py-6 gap-6 relative z-50 select-none shadow-[2px_0_12px_rgba(0,0,0,0.5)] justify-between h-full">
        {/* Top: Home Link */}
        <div className="flex flex-col items-center gap-6">
          <a href="index.html" title="Ana Menüye Dön" className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600/20 to-fuchsia-600/20 hover:from-violet-600 hover:to-fuchsia-600 border border-violet-500/20 hover:border-violet-400 flex items-center justify-center transition-all duration-300 shadow-md group">
            <span className="text-sm font-bold group-hover:scale-110 transition-transform">🏠</span>
          </a>
          <div className="w-8 h-[1px] bg-zinc-800"></div>
        </div>

        {/* Center: Audio Volume & Mute Controls */}
        <div className="flex flex-col items-center gap-4 py-4 px-2 w-full">
          <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest pointer-events-none scale-90 mb-1">SES</span>
          
          {/* Mute Button */}
          <button 
            type="button"
            onClick={() => {
              if (clickVolume > 0) {
                setOriginalVolumeBeforeMute(clickVolume);
                setClickVolume(0);
                notify("🔇 Efekt sesleri susturuldu", "info");
              } else {
                setClickVolume(originalVolumeBeforeMute > 0 ? originalVolumeBeforeMute : 0.4);
                notify("🔊 Efekt sesleri açıldı", "info");
              }
            }}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer ${
              clickVolume > 0 
                ? "bg-violet-600/10 hover:bg-violet-600/20 text-violet-400 border border-violet-500/20" 
                : "bg-zinc-900 text-zinc-500 border border-zinc-800 hover:border-zinc-700"
            }`}
            title={clickVolume > 0 ? "Sustur" : "Sesi Aç"}
          >
            {clickVolume > 0 ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          {/* Vertical Slider Wrapper */}
          <div className="h-28 flex flex-col items-center group relative mt-2 justify-center">
            <input 
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={clickVolume}
              onChange={(e) => {
                const vol = parseFloat(e.target.value);
                setClickVolume(vol);
                // Preview sound on drag (play a single audio)
                const audio = new Audio("tiklama.mp3");
                audio.volume = vol;
                audio.play().catch(() => {});
              }}
              style={{ writingMode: "vertical-lr", direction: "rtl", transform: "rotate(180deg)" }}
              className="accent-violet-500 bg-zinc-800 rounded-lg cursor-pointer h-20 w-1 hover:bg-zinc-700 transition"
              title={`Tıklama Sesi: %${Math.round(clickVolume * 100)}`}
            />
          </div>

          <div className="text-[10px] text-zinc-400 font-mono text-center select-none font-semibold">
            %{Math.round(clickVolume * 100)}
          </div>
        </div>

        {/* Bottom Logo or Icon Tracker */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-[1px] bg-zinc-800"></div>
          <div className="relative group cursor-help">
            <span className="text-base">🔊</span>
            <span className="absolute left-14 bottom-0 scale-0 group-hover:scale-100 transition-all bg-zinc-900 border border-zinc-805 text-zinc-300 text-[10px] rounded-lg px-2.5 py-1.5 whitespace-nowrap z-50 shadow-xl font-medium">
              Tıklama Sesi Ayarları
            </span>
          </div>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────
         LEFT SIDEBAR (COMPONENTS LIST)
      ─────────────────────────────────────────────────── */}
      <div className="w-[300px] flex-shrink-0 rgb-panel-bg rgb-border-right flex flex-col backdrop-blur-md relative z-40 select-none shadow-[4px_0_24px_rgba(124,58,237,0.1)] border-r border-violet-500/10">
        
        {/* Logo Header */}
        <div className="p-6 border-b border-zinc-850 flex items-center justify-between">
          <a href="index.html" className="flex flex-col group cursor-pointer hover:opacity-90 transition-opacity" id="webbuilder-logo-link">
            <span className="text-xl font-black bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent uppercase tracking-wider">
              WebBuilder<span className="text-xs align-top ml-0.5 font-extrabold animate-rgb-text">PRO</span>
            </span>
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">SaaS Starter Kit</span>
          </a>
        </div>

        {/* Component Search */}
        <div className="px-5 py-3 relative">
          <input
            type="text"
            placeholder="Bileşen ara..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full text-xs p-3 pl-9 bg-zinc-900 border border-zinc-800 rounded-xl text-white outline-none focus:border-violet-500/50 transition-all font-medium"
          />
          <span className="absolute left-8 top-1/2 -translate-y-1/2 text-sm text-zinc-500">🔍</span>
        </div>

        {/* Categorized List */}
        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-6 scrollbar-thin scrollbar-thumb-zinc-850 scrollbar-track-transparent">
          
          {/* Custom user elements list */}
          {customList.length > 0 && (
            <div className="space-y-3">
              <div className="text-[10px] text-amber-400 font-black tracking-widest uppercase flex items-center gap-1.5 min-w-[200px]">
                <span>⭐ DİNAMİK BİLEŞENLERİM</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {customList.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => {
                      const cid = "comp_" + Date.now();
                      setComponents((prev) => [
                        ...prev,
                        {
                          id: cid,
                          type: "custom",
                          htmlContent: c.html,
                          style: { width: "100%", paddingTop: "20px", paddingBottom: "20px" },
                          customProps: {}
                        }
                      ]);
                      setSelectedId(cid);
                      notify(`✨ "${c.name}" canvas'a eklendi.`);
                    }}
                    className="p-3 bg-gradient-to-br from-amber-500/10 to-amber-600/5 rounded-xl border border-amber-500/20 hover:border-amber-400 transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">⭐</span>
                      <div>
                        <div className="text-xs font-bold text-zinc-100">{c.name}</div>
                        <div className="text-[9px] text-zinc-500">Özel Şablon</div>
                      </div>
                    </div>
                    <button
                      onClick={(e) => deleteCustomComponent(c.id, e)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-zinc-800 text-zinc-400 hover:text-red-400 rounded-lg transition"
                    >
                      <Trash size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Standard categories */}
          {CATEGORIES.map((cat) => {
            const list = COMPONENT_LIST.filter(
              (c) =>
                c.category === cat.name &&
                (c.name.toLowerCase().includes(searchInput.toLowerCase()) ||
                  c.desc.toLowerCase().includes(searchInput.toLowerCase()))
            );

            if (list.length === 0) return null;

            return (
              <div key={cat.name} className="space-y-3">
                <div className="text-[10px] text-zinc-400 font-black tracking-widest uppercase flex items-center gap-1.5">
                  <span className="text-sm">{cat.icon}</span>
                  <span>{cat.name}</span>
                  <span className="text-[9px] bg-zinc-900 border border-zinc-800 text-zinc-500 px-1.5 py-0.5 rounded-full font-bold ml-auto">{list.length}</span>
                </div>
                <div className="space-y-2">
                  {list.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => addComponent(c.id)}
                      className="p-3 bg-zinc-900/60 rounded-xl border border-zinc-900 hover:border-zinc-800 hover:bg-zinc-900 hover:translate-x-1 duration-200 cursor-pointer flex items-center gap-3 relative overflow-hidden group shadow-sm shadow-black/5"
                    >
                      <div className="w-9 h-9 rounded-lg bg-zinc-850 flex items-center justify-center text-lg">{c.icon}</div>
                      <div className="flex-1">
                        <div className="text-xs font-bold text-zinc-100">{c.name}</div>
                        <div className="text-[9px] text-zinc-500 mt-0.5">{c.desc}</div>
                      </div>
                      {c.isNew && (
                        <span className="text-[8px] font-black tracking-wide bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-1.5 py-0.5 rounded uppercase">NEW</span>
                      )}
                      {c.isPro && (
                        <span className="text-[8px] font-black tracking-wide bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-1.5 py-0.5 rounded uppercase">PRO</span>
                      )}
                      {c.isHot && (
                        <span className="text-[8px] font-black tracking-wide bg-gradient-to-r from-red-500 to-amber-500 text-white px-1.5 py-0.5 rounded uppercase">HOT</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom component launcher button */}
        <div className="p-4 border-t border-zinc-850">
          <button
            onClick={() => setCustomModalOpen(true)}
            className="w-full p-4.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:opacity-95 text-white rounded-2xl flex flex-col items-center justify-center gap-2 duration-300 transform active:scale-95 shadow-lg shadow-cyan-600/10 cursor-pointer border border-cyan-500/20"
          >
            <Code size={18} />
            <div className="text-xs font-black tracking-wide uppercase">Özel Bileşen Yap</div>
            <div className="text-[9px] text-cyan-200">Kodla kendi şablonunu oluştur.</div>
          </button>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────
         CENTER PANEL (TOOLBAR & CANVAS & CONSOLE)
      ─────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Toolbar */}
        <div className="h-16 flex items-center justify-between px-6 rgb-panel-bg rgb-border-bottom backdrop-blur-md relative z-30 shadow-[0_4px_20px_rgba(244,63,94,0.06)] border-b border-rose-500/10">
          <div className="flex items-center gap-3">
            {/* Quick Commander button */}
            <button
              onClick={() => {
                setTabInputValue("");
                setTabStatusText("Komutunuzu yazın ve Enter'a basın...");
                setTabStatusColor("text-cyan-400");
                setTabOverlayOpen(true);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 hover:opacity-95 duration-300 shadow-md shadow-violet-500/10 text-white text-xs font-bold uppercase tracking-wide cursor-pointer relative"
            >
              <Sparkles size={13} className="animate-pulse" />
              <span>Komut Modu (TAB)</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={downloadHTMLFile}
              className="px-4 py-2 border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 text-xs font-bold rounded-xl flex items-center gap-1.5 transition cursor-pointer"
            >
              <Download size={13} />
              <span>HTML İndir</span>
            </button>
            <button
              onClick={() => setSaasModalOpen(true)}
              className="px-4 py-2 border border-zinc-850 bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 text-xs font-bold rounded-xl flex items-center gap-1.5 transition cursor-pointer"
            >
              <Package size={13} />
              <span>SaaS Export</span>
            </button>
            <button
              onClick={() => loadDefaultTemplate(true)}
              className="px-4 py-2 border border-zinc-850 bg-zinc-900/60 hover:bg-zinc-900 text-emerald-400 text-xs font-bold rounded-xl flex items-center gap-1.5 transition cursor-pointer"
              title="Örnek Tam Şablonu Sıfırla ve Yükle"
            >
              <RefreshCw size={13} />
              <span>Örnek Şablonu Yükle</span>
            </button>
            <button
              onClick={saveProject}
              className="px-4 py-2 border border-zinc-850 bg-zinc-900/60 hover:bg-zinc-900 text-zinc-200 text-xs font-bold rounded-xl flex items-center gap-1.5 transition cursor-pointer"
            >
              <Save size={13} />
              <span>Projeyi Kaydet</span>
            </button>
            <button
              onClick={() => {
                if (confirm("⚠️ Tüm tuval sıfırlanacaktır. Emin misiniz?")) {
                  setComponents([]);
                  setSelectedId(null);
                  notify("🗑️ Tuval temizlendi.", "err");
                }
              }}
              className="px-4 py-2 bg-gradient-to-r from-red-600 to-rose-600 hover:opacity-90 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition cursor-pointer border border-red-500/10"
            >
              <Trash2 size={13} />
              <span>Temizle</span>
            </button>
          </div>

          <div className="flex items-center gap-4">
            {/* Grid button Toggle */}
            <button
              onClick={() => setSnapOn(!snapOn)}
              className={`w-9 h-9 flex items-center justify-center rounded-xl border transition ${snapOn ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400" : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200"}`}
              title="Snap to Grid"
            >
              <Grid size={15} />
            </button>
            {/* Settings dialog button Toggle */}
            <button
              onClick={() => setSettingsOpen(!settingsOpen)}
              className="w-9 h-9 flex items-center justify-center rounded-xl border bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200 transition"
              title="Hızlı Ayarlar"
            >
              <Settings size={15} />
            </button>
            {/* Minimal User indicator */}
            <div className="flex items-center gap-3">
              <div
                onClick={() => setSettingsOpen(!settingsOpen)}
                className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 flex items-center justify-center text-lg cursor-pointer"
              >
                {selectedEmoji}
              </div>
              <span className="text-xs font-bold text-zinc-400 select-none hidden lg:inline">{username}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Canvas Container */}
        <div className="flex-1 overflow-auto bg-zinc-900/30 flex items-start justify-center p-8 scrollbar-thin">
          <div
            id="pageCanvas"
            className={`w-full max-w-4xl bg-white border border-zinc-300 rounded-3xl min-h-screen relative p-6 transition-all shadow-2xl ${snapOn ? "bg-[radial-gradient(#8b5cf6_1px,transparent_1px)] bg-[size:20px_20px]" : ""}`}
            style={{ minHeight: "850px" }}
          >
            {components.length === 0 ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 select-none pointer-events-none">
                <span className="text-5xl mb-3">🎨</span>
                <h4 className="text-zinc-400 font-bold text-base">Bileşen Sürükleyin veya Komut Verin</h4>
                <p className="text-zinc-500 text-xs max-w-sm leading-relaxed mt-2">
                  Soldan dilediğiniz bir bileşene tıklayarak ekleyin, ya da <kbd className="bg-zinc-150 border border-zinc-250 text-zinc-600 px-1.5 py-0.5 rounded text-[10px]">TAB</kbd> tuşuna basıp komut yazın!
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {components.map((comp) => {
                  const isSelected = comp.id === selectedId;
                  return (
                    <div
                      key={comp.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(comp.id);
                      }}
                      className={`component-wrapper relative group transition-all rounded-xl ${isSelected ? "ring-2 ring-cyan-400 ring-offset-2 shadow-[0_0_20px_rgba(34,211,238,0.4)]" : "hover:shadow-md border border-transparent hover:border-zinc-200/50"}`}
                    >
                      {/* Interactive block overlay controls */}
                      {isSelected && (
                        <div className="absolute -top-4 right-4 z-40 bg-zinc-900 text-white rounded-lg p-1 border border-zinc-800 shadow-md flex items-center gap-1">
                          <button
                            onClick={(e) => duplicateComponent(comp.id, e)}
                            className="p-1 hover:bg-zinc-800 rounded text-zinc-300 hover:text-white"
                            title="Kopyala"
                          >
                            <Copy size={12} />
                          </button>
                          <button
                            onClick={(e) => moveComponent(comp.id, "up", e)}
                            className="p-1 hover:bg-zinc-800 rounded text-zinc-300 hover:text-white"
                            title="Yukarı"
                          >
                            <ArrowUp size={12} />
                          </button>
                          <button
                            onClick={(e) => moveComponent(comp.id, "down", e)}
                            className="p-1 hover:bg-zinc-800 rounded text-zinc-300 hover:text-white"
                            title="Aşağı"
                          >
                            <ArrowDown size={12} />
                          </button>
                          <button
                            onClick={(e) => deleteComponent(comp.id, e)}
                            className="p-1 hover:bg-rose-900 hover:text-white rounded text-zinc-400"
                            title="Sil"
                          >
                            <Trash size={12} />
                          </button>
                        </div>
                      )}
                      
                      {/* Highlight layer */}
                      <div className="pointer-events-auto">
                        {renderInteractiveComponent(comp)}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────
         RIGHT DRAWER (PROPERTIES COMPONENT CONFIGURE)
      ─────────────────────────────────────────────────── */}
      <div className="w-[320px] flex-shrink-0 rgb-panel-bg rgb-border-left flex flex-col p-6 overflow-y-auto select-none backdrop-blur-md relative z-30 scrollbar-thin scrollbar-thumb-zinc-850 shadow-[-4px_0_24px_rgba(6,182,212,0.1)] border-l border-cyan-500/10">
        <h3 className="text-sm font-black text-transparent bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text uppercase tracking-widest mb-6 flex items-center gap-2">
          <span>📋 Özellikler</span>
        </h3>

        {selectedComp ? (
          <div className="space-y-6">
            
            {/* General Type indicator */}
            <div className="p-4 bg-zinc-900/60 rounded-xl border border-zinc-850 flex items-center gap-3">
              <span className="text-xl">🛠️</span>
              <div>
                <div className="text-xs font-bold text-zinc-100 uppercase">{selectedComp.type}</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Bileşen Yapılandırması</div>
              </div>
            </div>

            {/* Special parameters based on types (Live Clock and Countdown) */}
            {selectedComp.type === "countdown" && (
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl space-y-3">
                <h5 className="text-[10px] font-black text-amber-500/90 tracking-widest uppercase">⏳ Geri Sayım Ayarları</h5>
                <div>
                  <label className="text-[10px] block mb-1 text-zinc-400">Başlangıç Tarihi & Saati</label>
                  <input
                    type="datetime-local"
                    value={selectedComp.customProps.startDateTime?.slice(0, 16) || ""}
                    onChange={(e) => updateSelectedCustomProp("startDateTime", new Date(e.target.value).toISOString())}
                    className="w-full text-xs p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] block mb-1 text-zinc-400">Hedef Bitiş Tarihi & Saati</label>
                  <input
                    type="datetime-local"
                    value={selectedComp.customProps.endDateTime?.slice(0, 16) || ""}
                    onChange={(e) => updateSelectedCustomProp("endDateTime", new Date(e.target.value).toISOString())}
                    className="w-full text-xs p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-white"
                  />
                </div>
                <button
                  onClick={() => {
                    updateSelectedCustomProp("countdownActive", true);
                    notify("Geri sayım ayarları uygulandı!");
                  }}
                  className="w-full py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold duration-300"
                >
                  Geri Sayımı Başlat
                </button>
              </div>
            )}

            {selectedComp.type === "liveclock" && (
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl space-y-3">
                <h5 className="text-[10px] font-black text-cyan-400 tracking-widest uppercase">🕐 Canlı Saat Ayarları</h5>
                <div className="flex gap-2">
                  <button
                    onClick={() => updateSelectedCustomProp("liveClockActive", true)}
                    className="flex-1 py-1.5 bg-cyan-600 text-white rounded-md text-[10px] font-bold"
                  >
                    Canlıya Bağla
                  </button>
                  <button
                    onClick={() => updateSelectedCustomProp("liveClockActive", false)}
                    className="flex-1 py-1.5 bg-zinc-800 text-zinc-300 rounded-md text-[10px] font-bold"
                  >
                    Durdur
                  </button>
                </div>
              </div>
            )}

            {selectedComp.type === "tabs" && (
              <div className="p-4 bg-violet-500/10 border border-violet-500/30 rounded-xl space-y-3">
                <h5 className="text-[10px] font-black text-violet-400 tracking-widest uppercase">📑 Sekme Ayarları</h5>
                <div>
                  <label className="text-[10px] block mb-1 text-zinc-400">Aktif Sekme Seçimi</label>
                  <select
                    value={selectedComp.customProps.tabActiveIndex || 0}
                    onChange={(e) => updateSelectedCustomProp("tabActiveIndex", parseInt(e.target.value))}
                    className="w-full text-xs p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-white"
                  >
                    <option value="0">1. Sekme</option>
                    <option value="1">2. Sekme</option>
                    <option value="2">3. Sekme</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] block mb-1 text-zinc-400">Sekme İçeriği (Özet)</label>
                  <textarea
                    value={selectedComp.customProps.tabContent || ""}
                    onChange={(e) => updateSelectedCustomProp("tabContent", e.target.value)}
                    placeholder="Gösterilecek açıklama..."
                    className="w-full text-xs p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-white font-medium min-h-[60px]"
                  />
                </div>
              </div>
            )}

            {/* Dynamic Sizing controls */}
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">📐 Dış Düzey Ayarları</label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[9px] text-zinc-500">Üst Boşluk (px)</span>
                  <input
                    type="number"
                    value={parseInt(selectedComp.style?.paddingTop) || 0}
                    onChange={(e) => updateSelectedStyle("paddingTop", e.target.value + "px")}
                    className="w-full mt-1 p-2 bg-zinc-900 border border-zinc-850 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <span className="text-[9px] text-zinc-500">Alt Boşluk (px)</span>
                  <input
                    type="number"
                    value={parseInt(selectedComp.style?.paddingBottom) || 0}
                    onChange={(e) => updateSelectedStyle("paddingBottom", e.target.value + "px")}
                    className="w-full mt-1 p-2 bg-zinc-900 border border-zinc-850 rounded-lg text-xs"
                  />
                </div>
              </div>
              <div>
                <span className="text-[9px] text-zinc-500 block">Opaklık Derecesi</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={selectedComp.style?.opacity || "1"}
                  onChange={(e) => updateSelectedStyle("opacity", e.target.value)}
                  className="w-full mt-2"
                />
              </div>
            </div>

            {/* Transform Controls (Scale / Rotation) */}
            <div className="space-y-3">
              <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">🌀 Döndürme & Ölçek</label>
              <div>
                <div className="flex justify-between text-[9px] text-zinc-500">
                  <span>Ölçeklendirme</span><span>{selectedComp.customProps.scale || 100}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="150"
                  step="5"
                  value={selectedComp.customProps.scale || 100}
                  onChange={(e) => updateSelectedCustomProp("scale", parseInt(e.target.value))}
                  className="w-full mt-2"
                />
              </div>
              <div>
                <div className="flex justify-between text-[9px] text-zinc-500">
                  <span>Açısal Eğim</span><span>{selectedComp.customProps.rotate || 0}°</span>
                </div>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  value={selectedComp.customProps.rotate || 0}
                  onChange={(e) => updateSelectedCustomProp("rotate", parseInt(e.target.value))}
                  className="w-full mt-2"
                />
              </div>
            </div>

            {/* Special Image Adjustments (Filters etc) */}
            {selectedComp.type === "image" && (
              <div className="space-y-3 p-4 bg-zinc-900 rounded-xl border border-zinc-850">
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">🎨 Görsel Filtre Düzenleme</label>
                <div>
                  <div className="flex justify-between text-[9px] text-zinc-500">
                    <span>Bulanıklık (Blur)</span><span>{selectedComp.customProps.imageBlur || 0}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="15"
                    value={selectedComp.customProps.imageBlur || 0}
                    onChange={(e) => updateSelectedCustomProp("imageBlur", parseInt(e.target.value))}
                    className="w-full mt-1.5"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[9px] text-zinc-500">
                    <span>Parlaklık</span><span>{selectedComp.customProps.imageBrightness || 100}%</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="200"
                    value={selectedComp.customProps.imageBrightness || 100}
                    onChange={(e) => updateSelectedCustomProp("imageBrightness", parseInt(e.target.value))}
                    className="w-full mt-1.5"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[9px] text-zinc-500">
                    <span>Kontrast</span><span>{selectedComp.customProps.imageContrast || 100}%</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="200"
                    value={selectedComp.customProps.imageContrast || 100}
                    onChange={(e) => updateSelectedCustomProp("imageContrast", parseInt(e.target.value))}
                    className="w-full mt-1.5"
                  />
                </div>
                <div className="pt-2">
                  <label className="text-[10px] text-zinc-500 block mb-1">Görsel Kaynak Bağlantısı (URL)</label>
                  <input
                    type="text"
                    value={selectedComp.customProps.imageUrl || ""}
                    onChange={(e) => updateSelectedCustomProp("imageUrl", e.target.value)}
                    className="w-full text-xs p-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
              </div>
            )}

            {/* Custom URL target connections */}
            <div className="space-y-3 p-4 bg-zinc-900 rounded-xl border border-zinc-850">
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">🔗 Yönlendirme (Köprü Kurucu)</label>
              <div>
                <span className="text-[9px] text-zinc-500">Ulaşılacak URL Bağlantısı</span>
                <input
                  type="text"
                  value={selectedComp.customProps.primaryLinkUrl || ""}
                  onChange={(e) => updateSelectedCustomProp("primaryLinkUrl", e.target.value)}
                  placeholder="https://siteniz.com"
                  className="w-full text-xs p-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white mt-1"
                />
              </div>
              <div>
                <span className="text-[9px] text-zinc-500">Bağlantı Hedefi</span>
                <select
                  value={selectedComp.customProps.primaryLinkTarget || "_self"}
                  onChange={(e) => updateSelectedCustomProp("primaryLinkTarget", e.target.value)}
                  className="w-full text-xs p-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white mt-1"
                >
                  <option value="_self">Aynı Sekmede</option>
                  <option value="_blank">Yeni Sekmede</option>
                </select>
              </div>
            </div>
            
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 select-none">
            <span className="text-4xl text-zinc-600 mb-2">📋</span>
            <div className="text-xs font-bold text-zinc-500">Düzenleme Alanı Boş</div>
            <div className="text-[10px] text-zinc-600 mt-1 max-w-[180px]">Bileşeni özelleştirmek için tuvalden bir seçim yapın.</div>
          </div>
        )}
      </div>

      {/* ──────────────────────────────────────────────────
         NOTIFICATION SYSTEM TOASTS
      ─────────────────────────────────────────────────── */}
      <div className="fixed bottom-6 right-6 z-[99999] flex flex-col gap-2 max-w-sm">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`p-4 rounded-xl text-xs font-bold text-white shadow-xl animate-bounce flex items-center gap-2.5 min-w-[260px] ${n.type === "err" ? "bg-rose-600 shadow-rose-600/10" : n.type === "info" ? "bg-violet-600 shadow-violet-600/10" : "bg-emerald-600 shadow-emerald-500/10"}`}
          >
            <span>{n.type === "err" ? "🗑️" : n.type === "info" ? "ℹ️" : "✅"}</span>
            <span>{n.msg}</span>
          </div>
        ))}
      </div>

      {/* ──────────────────────────────────────────────────
         MODAL 1: TAB COMMAND OVERLAY (HIZLI KOMUT MODU)
      ─────────────────────────────────────────────────── */}
      {tabOverlayOpen && (
        <div
          onClick={() => setTabOverlayOpen(false)}
          className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rgb-panel-bg border-2 animate-rgb-glow rounded-3xl p-8 shadow-2xl relative cursor-default shadow-cyan-500/15"
          >
            {/* Header */}
            <div className="flex items-center gap-3.5 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center text-xl text-zinc-950 font-black">⌨️</div>
              <div>
                <h4 className="text-white font-extrabold text-base">Hızlı Komut Modu</h4>
                <div className="text-[10px] text-cyan-400 tracking-wider">Tab ile Aç / Kapat • Enter Çalıştır</div>
              </div>
              <button
                onClick={() => setTabOverlayOpen(false)}
                className="ml-auto w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center"
              >
                <X size={15} />
              </button>
            </div>

            {/* Search/Command Box input */}
            <div className="space-y-4">
              <input
                id="wbTabInput"
                type="text"
                placeholder="Örn: Geri sayım ekle, altına bülten koy veya özel senaryolar..."
                value={tabInputValue}
                onChange={(e) => {
                  setTabInputValue(e.target.value);
                  wTH(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") runTabCommand();
                }}
                className="w-full p-4 bg-zinc-900 border-2 border-cyan-500/30 text-white rounded-xl text-sm font-semibold outline-none focus:border-cyan-400 focus:shadow-md focus:shadow-cyan-500/5 placeholder-zinc-500"
                autoComplete="off"
              />
              <div className={`text-xs font-bold leading-relaxed ${tabStatusColor}`}>
                {tabStatusText}
              </div>
            </div>

            {/* Interactive Progress Indicator active */}
            {tabProgress && (
              <div className="h-1.5 w-full bg-zinc-900 rounded-full mt-4 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300"
                  style={{ width: `${tabProgressBarWidth}%` }}
                ></div>
              </div>
            )}

            {/* Quick Macro prompt selectors */}
            <div className="mt-8 border-t border-zinc-850 pt-6">
              <div className="text-[10.5px] text-zinc-500 font-extrabold tracking-widest uppercase mb-3">🔥 GERÇEK ZAMANLI SENARYO MAKROSU</div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => {
                    const macroText = "İlk önce şu bileşeni koy ve Geri sayım bileşeni Metinlerin altına koy geri sayım bileşeni XXXXXX tarihinde başlayıp XXXXXX tarihinde bitsin ve bitincede Resim bileşeni birden belirsin. Resim bileşeni belirdikten 2 saniye sonra Şu şablonu onun altına koy";
                    setTabInputValue(macroText);
                    setTabStatusText("✅ Özel makro seçildi! Başlatmak için Enter'a basın.");
                    setTabStatusColor("text-cyan-300");
                  }}
                  className="px-4 py-2 bg-violet-600/10 border border-violet-500/30 hover:border-violet-400 text-violet-300 rounded-xl text-[10px] sm:text-xs font-semibold cursor-pointer tracking-wide flex items-center gap-1.5 active:scale-95 duration-200"
                >
                  <Sparkles size={11} className="text-violet-400" />
                  <span>5sn Geri Sayım & Görsel & SaaS Şablonu Akışı (Turkish)</span>
                </button>
                <button
                  onClick={() => {
                    setTabInputValue("Navbar ekle, altına SaaS Hero ekle, altına Fiyatlandırma ekle");
                    setTabStatusText("🔑 Navbar + SaaS Hero + Fiyatlandırma");
                    setTabStatusColor("text-cyan-300");
                  }}
                  className="px-4 py-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 rounded-xl text-[10px] sm:text-xs font-medium cursor-pointer"
                >
                  🧭 Tam Ürün Sayfası Küpesi
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────
         MODAL 2: CUSTOM CODE EXECUTOR COMPONENT CREATION
      ─────────────────────────────────────────────────── */}
      {customModalOpen && (
        <div
          onClick={() => setCustomModalOpen(false)}
          className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rgb-panel-bg border-2 animate-rgb-glow rounded-3xl p-8 shadow-2xl overflow-y-auto max-h-[90vh] shadow-violet-500/15"
          >
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-white font-extrabold text-lg flex items-center gap-2">
                <span>💻 Özel Şablon Tasarlayıcı</span>
              </h4>
              <button
                onClick={() => setCustomModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center"
              >
                <X size={15} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-2">HTML & CSS Kodu (Tailwind Destekli)</label>
                <textarea
                  value={customHTML}
                  onChange={(e) => setCustomHTML(e.target.value)}
                  className="w-full h-80 p-4 bg-zinc-900 text-green-400 border border-zinc-800 rounded-xl font-mono text-xs focus:border-cyan-500/50 outline-none"
                  style={{ resize: "none" }}
                />
              </div>

              <div>
                <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-2">Bileşen Önizlemesi</label>
                <div 
                  className="w-full h-80 bg-zinc-900 rounded-xl overflow-auto p-4 flex items-center justify-center text-zinc-400 border border-zinc-850"
                  dangerouslySetInnerHTML={{ __html: customHTML }}
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Örn: Giriş Paneli veya Alt Bilgi..."
                className="w-full sm:flex-1 p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white outline-none focus:border-cyan-500/40 text-xs font-semibold"
              />
              <button
                onClick={saveCustomComponent}
                className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition cursor-pointer"
              >
                💾 Şablonu Kaydet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────
         MODAL 3: SAAS EXPORT SETTINGS MODEL
      ─────────────────────────────────────────────────── */}
      {saasModalOpen && (
        <div
          onClick={() => setSaasModalOpen(false)}
          className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rgb-panel-bg border-2 animate-rgb-glow rounded-3xl p-8 shadow-2xl relative select-none shadow-fuchsia-500/15"
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h4 className="text-white text-xl font-black bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">🚀 SaaS Starter Kit Export</h4>
                <p className="text-zinc-500 text-xs mt-1">Sitenizi pro paketlere özel modern entegrasyonlar ile birlikte indirin.</p>
              </div>
              <button
                onClick={() => setSaasModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div
                onClick={() => setSelectedPlan("starter")}
                className={`p-6 bg-zinc-900 border rounded-2xl cursor-pointer hover:border-violet-500/50 transition-all ${selectedPlan === "starter" ? "border-violet-500 shadow-lg shadow-violet-500/10" : "border-zinc-800 opacity-60"}`}
              >
                <div className="font-extrabold text-white text-base">🌱 Starter</div>
                <div className="text-2xl font-black bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent my-1">Ücretsiz</div>
                <ul className="text-[10px] text-zinc-400 space-y-2 mt-4">
                  <li>✓ Standart HTML / CSS</li>
                  <li>✓ Tüm Tasarım Parçaları</li>
                  <li>✓ Sürükle Bırak Temiz Kod</li>
                </ul>
              </div>

              <div
                onClick={() => setSelectedPlan("pro")}
                className={`p-6 bg-zinc-900 border rounded-2xl cursor-pointer hover:border-violet-500/50 transition-all ${selectedPlan === "pro" ? "border-violet-500 shadow-lg shadow-violet-500/10" : "border-zinc-800 opacity-60"}`}
              >
                <div className="font-extrabold text-white text-base">⚡ Pro Paket</div>
                <div className="text-2xl font-black bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent my-1">$29<span className="text-xs">/ay</span></div>
                <ul className="text-[10px] text-zinc-400 space-y-2 mt-4">
                  <li>✓ Her şey dahil + React hazır</li>
                  <li>✓ SEO Meta Optimizasyonu</li>
                  <li>✓ Vercel Kolay Canlı Entegrasyon</li>
                </ul>
              </div>

              <div
                onClick={() => setSelectedPlan("enterprise")}
                className={`p-6 bg-zinc-900 border rounded-2xl cursor-pointer hover:border-violet-500/50 transition-all ${selectedPlan === "enterprise" ? "border-violet-500 shadow-lg shadow-violet-500/10" : "border-zinc-800 opacity-60"}`}
              >
                <div className="font-extrabold text-white text-base">🏢 Enterprise</div>
                <div className="text-2xl font-black bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent my-1">$99<span className="text-xs">/ay</span></div>
                <ul className="text-[10px] text-zinc-400 space-y-2 mt-4">
                  <li>✓ Pro + Next.js Hazır Kod Yapısı</li>
                  <li>✓ Stripe Ödeme Bağlantı API</li>
                  <li>✓ 7/24 Kesintisiz Destek Hattı</li>
                </ul>
              </div>
            </div>

            <button
              onClick={() => {
                downloadHTMLFile();
                setSaasModalOpen(false);
              }}
              className="w-full py-4 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 hover:opacity-95 text-white font-extrabold rounded-2xl text-sm shadow-xl shadow-fuchsia-600/10 cursor-pointer"
            >
              📥 Seçili ({selectedPlan.toUpperCase()}) Paketi İndir
            </button>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────
         MODAL 4: QUICK CONFIG / SETTINGS DIALOG
      ─────────────────────────────────────────────────── */}
      {settingsOpen && (
        <div
          onClick={() => setSettingsOpen(false)}
          className="fixed inset-0 z-[99990] bg-black/40 backdrop-blur-sm flex items-start justify-end p-6 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-80 rgb-panel-bg border-2 animate-rgb-glow rounded-2xl p-6 shadow-2xl mt-16 cursor-default space-y-5 shadow-emerald-500/15"
          >
            <div className="flex items-center justify-between border-b border-zinc-850 pb-3">
              <span className="text-xs font-black tracking-wide text-zinc-400 block uppercase">Hızlı Ayarlar</span>
              <button
                onClick={() => setSettingsOpen(false)}
                className="text-zinc-500 hover:text-white transition"
              >
                <X size={14} />
              </button>
            </div>

            {/* Profile name and emoji */}
            <div className="space-y-3">
              <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Görünür İsim</label>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  localStorage.setItem("wb_profile_react", JSON.stringify({ username: e.target.value, selectedEmoji }));
                }}
                className="w-full text-xs p-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-white"
              />
            </div>

            {/* Avatar Selector list */}
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Avatar İkonu</label>
              <div className="grid grid-cols-6 gap-2 text-center text-lg">
                {["👤", "🧑", "👩", "👨", "🤴", "🦸", "🧙", "🐱", "🐶", "🦁", "🦊", "🎭"].map((em) => (
                  <div
                    key={em}
                    onClick={() => {
                      setSelectedEmoji(em);
                      localStorage.setItem("wb_profile_react", JSON.stringify({ username, selectedEmoji: em }));
                    }}
                    className={`p-1 bg-zinc-900 rounded-lg cursor-pointer hover:bg-zinc-800 transition border ${selectedEmoji === em ? "border-violet-500" : "border-transparent"}`}
                  >
                    {em}
                  </div>
                ))}
              </div>
            </div>

            {/* General Mode selection */}
            <div className="space-y-2 pt-3 border-t border-zinc-850">
              <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Karanlık / Aydınlık Mod</label>
              <div className="grid grid-cols-3 gap-1 bg-zinc-900/60 border border-zinc-850 rounded-xl p-1">
                <button
                  onClick={() => setMode("rgb")}
                  className={`py-1.5 rounded-lg text-[10px] font-black tracking-widest transition uppercase cursor-pointer ${mode === "rgb" ? "bg-gradient-to-r from-rose-500 via-violet-600 to-cyan-500 shadow-[0_0_12px_rgba(139,92,246,0.6)] text-white" : "text-zinc-400 hover:text-zinc-200 bg-transparent"}`}
                >
                  🌈 RGB
                </button>
                <button
                  onClick={() => setMode("dark")}
                  className={`py-1.5 rounded-lg text-[10px] font-bold tracking-wide transition uppercase cursor-pointer ${mode === "dark" ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-zinc-200 bg-transparent"}`}
                >
                  🌙 Gece
                </button>
                <button
                  onClick={() => setMode("light")}
                  className={`py-1.5 rounded-lg text-[10px] font-bold tracking-wide transition uppercase cursor-pointer ${mode === "light" ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-zinc-200 bg-transparent"}`}
                >
                  ☀️ Sabah
                </button>
              </div>
            </div>

            {/* Saved Projects section */}
            {projects.length > 0 && (
              <div className="space-y-2 pt-3 border-t border-zinc-850">
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">📂 Kayıtlı Projelerim</label>
                <div className="max-h-32 overflow-y-auto space-y-1 bg-zinc-900/30 p-1.5 rounded-lg border border-zinc-850">
                  {projects.map((p, i) => (
                    <div key={p.timestamp} className="flex justify-between items-center p-1.5 bg-zinc-900 rounded group">
                      <span className="text-[10px] text-zinc-300 font-bold font-mono truncate max-w-[120px]">{p.name}</span>
                      <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => loadProject(i)}
                          className="px-1.5 py-0.5 bg-violet-600 text-white text-[8px] font-bold rounded"
                        >
                          Yükle
                        </button>
                        <button
                          onClick={() => deleteProject(i)}
                          className="px-1.5 py-0.5 bg-red-650 text-white text-[8px] font-bold rounded"
                        >
                          Sil
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

// Simple parsing handler just mimicking search/macro status box updates
const wTH = (v: string) => {
  // Safe parsing helper log
};
