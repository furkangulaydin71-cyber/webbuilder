import { ComponentItem } from "./types";

export const CATEGORIES = [
  { name: "SaaS Paketi", icon: "🚀", count: 5 },
  { name: "Sektörel Şablonlar", icon: "✨", count: 8 },
  { name: "Temel", icon: "📦", count: 9 },
  { name: "Sayfa Bölümleri", icon: "📑", count: 5 },
  { name: "Yeni Bileşenler", icon: "✨", count: 10 },
  { name: "Süper Fonksiyonel", icon: "🔥", count: 10 },
  { name: "Pro Plus Paketi", icon: "🧩", count: 8 },
  { name: "Ultra Mega", icon: "👑", count: 5 }
];

export const COMPONENT_LIST: ComponentItem[] = [
  // SaaS Paketi
  { id: "saashero", name: "SaaS Hero", desc: "Modern dark hero", icon: "🌌", category: "SaaS Paketi", isPro: true },
  { id: "pricing", name: "Fiyatlandırma", desc: "3-tier pricing", icon: "💰", category: "SaaS Paketi", isPro: true },
  { id: "features", name: "Özellikler", desc: "Feature grid", icon: "⚡", category: "SaaS Paketi", isPro: true },
  { id: "testimonials", name: "Referanslar", desc: "Dark testimonials", icon: "💬", category: "SaaS Paketi", isPro: true },
  { id: "ctabanner", name: "CTA Banner", desc: "RGB call-to-action", icon: "📣", category: "SaaS Paketi", isNew: true },

  // Sektörel Şablonlar
  { id: "techhero", name: "Teknoloji", desc: "SaaS & Startup", icon: "💻", category: "Sektörel Şablonlar", isPro: true },
  { id: "restaurant", name: "Restoran", desc: "Fine Dining", icon: "🍽️", category: "Sektörel Şablonlar", isPro: true },
  { id: "barber", name: "Berber", desc: "Barbershop", icon: "✂️", category: "Sektörel Şablonlar", isPro: true },
  { id: "ekip", name: "Ekip", desc: "Portfolio & Team", icon: "👥", category: "Sektörel Şablonlar", isPro: true },
  { id: "gym", name: "Spor Salonu", desc: "Fitness & Gym", icon: "💪", category: "Sektörel Şablonlar", isPro: true },
  { id: "realestate", name: "Lüks Emlak", desc: "Real Estate", icon: "🏡", category: "Sektörel Şablonlar", isPro: true },
  { id: "clinic", name: "Klinik", desc: "Healthcare Template", icon: "🏥", category: "Sektörel Şablonlar", isPro: true },
  { id: "education", name: "Eğitim", desc: "Online Course Template", icon: "🎓", category: "Sektörel Şablonlar", isPro: true },

  // Temel
  { id: "hero", name: "Hero Bölümü", desc: "Ana banner", icon: "🚀", category: "Temel" },
  { id: "navbar", name: "Navbar", desc: "Navigasyon çubuğu", icon: "🧭", category: "Temel" },
  { id: "twocol", name: "2 Kolon", desc: "Split layout", icon: "📰", category: "Temel" },
  { id: "threecol", name: "3 Kolon", desc: "3-card grid", icon: "🗃️", category: "Temel" },
  { id: "stats", name: "İstatistikler", desc: "4 stat banner", icon: "📊", category: "Temel" },
  { id: "text", name: "Metin Bloğu", desc: "Başlık & paragraf", icon: "📄", category: "Temel" },
  { id: "image", name: "Resim", desc: "Görsel bileşen", icon: "🖼️", category: "Temel" },
  { id: "video", name: "Video Bölüm", desc: "Video placeholder", icon: "▶️", category: "Temel" },
  { id: "clients", name: "Müşteriler", desc: "Logo strip", icon: "🏢", category: "Temel" },

  // Sayfa Bölümleri
  { id: "team", name: "Ekip", desc: "4 üye kartı", icon: "🧑‍🤝‍🧑", category: "Sayfa Bölümleri" },
  { id: "faq", name: "SSS / FAQ", desc: "Sık sorulan sorular", icon: "❓", category: "Sayfa Bölümleri" },
  { id: "blog", name: "Blog Grid", desc: "3 yazı kartı", icon: "📝", category: "Sayfa Bölümleri" },
  { id: "contact", name: "İletişim", desc: "Form + bilgiler", icon: "📬", category: "Sayfa Bölümleri" },
  { id: "footer", name: "Footer", desc: "Site altbilgisi", icon: "🏁", category: "Sayfa Bölümleri" },

  // Yeni Bileşenler
  { id: "gallery", name: "Galeri", desc: "6 görselli grid", icon: "🖼️", category: "Yeni Bileşenler", isNew: true },
  { id: "timeline", name: "Zaman Çizelgesi", desc: "Timeline layout", icon: "⏱️", category: "Yeni Bileşenler", isNew: true },
  { id: "tabs", name: "Sekmeler", desc: "Tabbed content", icon: "📑", category: "Yeni Bileşenler", isNew: true },
  { id: "accordion", name: "Akordeon", desc: "Genişleyen içerik", icon: "📋", category: "Yeni Bileşenler", isNew: true },
  { id: "cards", name: "Kart Grid", desc: "4 özellik kartı", icon: "🎴", category: "Yeni Bileşenler", isNew: true },
  { id: "newsletter", name: "Newsletter", desc: "E-posta formu", icon: "📧", category: "Yeni Bileşenler", isNew: true },
  { id: "slider", name: "Slider", desc: "Kaydırmalı banner", icon: "🎠", category: "Yeni Bileşenler", isNew: true },
  { id: "counter", name: "Sayaç", desc: "Animasyonlu sayılar", icon: "🔢", category: "Yeni Bileşenler", isNew: true },
  { id: "map", name: "Harita", desc: "Google Maps", icon: "🗺️", category: "Yeni Bileşenler", isNew: true },
  { id: "social", name: "Sosyal Medya", desc: "İkonlu linkler", icon: "🌐", category: "Yeni Bileşenler", isNew: true },

  // Süper Fonksiyonel
  { id: "livecounter", name: "Canlı İndirme Sayacı", desc: "Gerçek zamanlı sayaç", icon: "📊", category: "Süper Fonksiyonel", isHot: true },
  { id: "interactivebutton", name: "İnteraktif Buton", desc: "Animasyonlu CTA", icon: "🎯", category: "Süper Fonksiyonel", isHot: true },
  { id: "messageform", name: "Mesaj Gönder Formu", desc: "Ön izlemede çalışır", icon: "💬", category: "Süper Fonksiyonel", isHot: true },
  { id: "liveclock", name: "Canlı Saat", desc: "Gerçek zamanlı", icon: "⏰", category: "Süper Fonksiyonel", isHot: true },
  { id: "countdown", name: "Geri Sayım", desc: "Kampanya sayacı", icon: "⏱️", category: "Süper Fonksiyonel", isHot: true },
  { id: "socialstats", name: "Sosyal Medya Stats", desc: "Takipçi sayaçları", icon: "📱", category: "Süper Fonksiyonel", isHot: true },
  { id: "chatbubble", name: "Chat Balonu", desc: "WhatsApp tarzı", icon: "💭", category: "Süper Fonksiyonel", isHot: true },
  { id: "progressbar", name: "İlerleme Çubuğu", desc: "Animasyonlu bar", icon: "📈", category: "Süper Fonksiyonel", isHot: true },
  { id: "emailcapture", name: "E-posta Kayıt", desc: "Newsletter formu", icon: "📧", category: "Süper Fonksiyonel", isHot: true },
  { id: "videoplayer", name: "Video Player", desc: "YouTube/Vimeo", icon: "▶️", category: "Süper Fonksiyonel", isHot: true },

  // Pro Plus Pack
  { id: "loginpanel", name: "Login Panel", desc: "Auth giriş kartı", icon: "🔐", category: "Pro Plus Paketi", isNew: true },
  { id: "signupform", name: "Kayıt Formu", desc: "Kullanıcı oluşturma", icon: "📝", category: "Pro Plus Paketi", isNew: true },
  { id: "featurelist", name: "Feature List", desc: "Checklist blok", icon: "✅", category: "Pro Plus Paketi", isNew: true },
  { id: "kpirow", name: "KPI Row", desc: "4 metrik satırı", icon: "📌", category: "Pro Plus Paketi", isNew: true },
  { id: "roadmap", name: "Roadmap", desc: "Ürün yol haritası", icon: "🛣️", category: "Pro Plus Paketi", isNew: true },
  { id: "eventcard", name: "Etkinlik Kartı", desc: "Workshop / webinar", icon: "📅", category: "Pro Plus Paketi", isNew: true },
  { id: "comparisontable", name: "Karşılaştırma", desc: "Plan kıyas tablosu", icon: "📋", category: "Pro Plus Paketi", isNew: true },
  { id: "testimonialcarousel", name: "Yorum Carousel", desc: "Slider yorum bölümü", icon: "🎠", category: "Pro Plus Paketi", isNew: true },

  // Ultra Mega
  { id: "seoblock", name: "SEO Blok", desc: "Meta & OG otomatik", icon: "🔍", category: "Ultra Mega" },
  { id: "parallaxhero", name: "Parallax Hero", desc: "Derinlik efektli banner", icon: "🌅", category: "Ultra Mega" },
  { id: "glassmorphcard", name: "Glassmorphism Kart", desc: "Cam efektli modern kart", icon: "🪟", category: "Ultra Mega" },
  { id: "typewritertext", name: "Typewriter Yazı", desc: "Yazı yazma animasyonu", icon: "⌨️", category: "Ultra Mega" },
  { id: "cookieconsent", name: "Cookie Banner", desc: "KVKK uyumlu bildirim", icon: "🍪", category: "Ultra Mega" }
];

export const getComponentTemplate = (type: string): string => {
  const T: Record<string, string> = {
    saashero: `<div class="saas-hero py-20 px-8 bg-zinc-950 text-white min-h-[500px] flex items-center justify-center relative overflow-hidden text-center rounded-2xl border border-zinc-800">
      <div class="relative z-10 max-w-3xl mx-auto">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 font-medium text-xs sm:text-sm tracking-wide">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>SaaS v2.0 Yayında!</span>
        </div>
        <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-violet-300 to-cyan-300 bg-clip-text text-transparent leading-none">
          İşinizi Hızlandıracak Tek Platform
        </h1>
        <p class="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Ekipler ve bireyler için tasarlanmış güçlü araçlarla daha hızlı çalışın, daha az harcayın ve daha fazlasını başarın.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-4">
          <button class="px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-90 text-white font-bold rounded-xl shadow-lg shadow-violet-500/20 transition duration-300 transform hover:-translate-y-0.5 cursor-pointer">
            Ücretsiz Başla →
          </button>
          <button class="px-8 py-4 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-bold rounded-xl border border-zinc-800 transition duration-300 cursor-pointer">
            ▶ Demo İzle
          </button>
        </div>
      </div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.12),transparent_60%)] pointer-events-none"></div>
    </div>`,

    pricing: `<div class="pricing py-16 px-8 bg-white border border-zinc-200 rounded-3xl">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <h2 class="text-3xl sm:text-4xl font-black text-zinc-900 mb-3 tracking-tight">Şeffaf Fiyatlar</h2>
        <p class="text-zinc-500 text-base">İhtiyacınıza uygun planı seçin. İstediğiniz zaman iptal edin.</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div class="p-8 rounded-2xl border border-zinc-200 bg-zinc-50 flex flex-col transition duration-300 hover:border-violet-500/30">
          <h3 class="text-xl font-bold text-zinc-800 mb-2">Başlangıç</h3>
          <div class="text-3xl font-black text-zinc-900 mb-1">₺0</div>
          <p class="text-zinc-400 text-xs mb-6">/ay - Kredi kartı gerekmez</p>
          <ul class="space-y-3 text-sm text-zinc-600 mb-8 flex-1">
            <li class="flex items-center gap-2">✓ 3 Aktif Proje</li>
            <li class="flex items-center gap-2">✓ 5 GB Bulut Depolama</li>
            <li class="flex items-center gap-2">✓ Temel Raporlama</li>
            <li class="flex items-center gap-2">✓ Topluluk Desteği</li>
          </ul>
          <button class="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-xl transition cursor-pointer">Ücretsiz Başla</button>
        </div>
        <div class="p-8 rounded-2xl border-2 border-violet-600 bg-zinc-950 text-white flex flex-col relative transform hover:scale-[1.02] transition duration-300 shadow-xl shadow-violet-500/10">
          <div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xs font-black tracking-widest px-4 py-1 rounded-full uppercase">EN POPÜLER</div>
          <h3 class="text-xl font-bold mb-2">Pro Paket</h3>
          <div class="text-3xl font-black text-violet-300 mb-1">₺299</div>
          <p class="text-zinc-500 text-xs mb-6">/ay - Yıllık faturalandırma</p>
          <ul class="space-y-3 text-sm text-zinc-300 mb-8 flex-1">
            <li class="flex items-center gap-2 text-violet-200 font-medium">✓ Sınırsız Proje</li>
            <li class="flex items-center gap-2">✓ 100 GB Güvenli Depolama</li>
            <li class="flex items-center gap-2">✓ Gelişmiş Analitik Dashboard</li>
            <li class="flex items-center gap-2">✓ 7/24 Öncelikli Canlı Destek</li>
          </ul>
          <button class="w-full py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-95 text-white font-bold rounded-xl transition cursor-pointer">Pro'ya Yükselt</button>
        </div>
        <div class="p-8 rounded-2xl border border-zinc-200 bg-zinc-50 flex flex-col transition duration-300 hover:border-violet-500/30">
          <h3 class="text-xl font-bold text-zinc-800 mb-2">Enterprise</h3>
          <div class="text-3xl font-black text-zinc-900 mb-1">₺999</div>
          <p class="text-zinc-400 text-xs mb-6">/ay - Özel kurumsal sözleşme</p>
          <ul class="space-y-3 text-sm text-zinc-600 mb-8 flex-1">
            <li class="flex items-center gap-2">✓ Her şey dahil sınır yok!</li>
            <li class="flex items-center gap-2">✓ 1 TB Özel Depolama</li>
            <li class="flex items-center gap-2">✓ Özel API ve Entegrasyon</li>
            <li class="flex items-center gap-2">✓ Kesintisiz SLA Desteği</li>
          </ul>
          <button class="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-xl transition cursor-pointer">Satışla Görüş</button>
        </div>
      </div>
    </div>`,

    features: `<div class="features py-16 px-8 bg-zinc-50 rounded-3xl border border-zinc-200">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <h2 class="text-3xl sm:text-4xl font-black text-zinc-900 mb-3 tracking-tight">Neden Bizi Seçmelisiniz?</h2>
        <p class="text-zinc-500 text-base">İhtiyacınız olan her şey tek bir akıllı platformda.</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div class="p-6 bg-white rounded-2xl border border-zinc-200 transition duration-300 hover:shadow-lg">
          <div class="w-12 h-12 rounded-xl bg-violet-100 text-violet-600 font-extrabold flex items-center justify-center text-2xl mb-4">⚡</div>
          <h3 class="text-lg font-bold text-zinc-800 mb-2">Süper Hızlı Altyapı</h3>
          <p class="text-zinc-500 text-sm leading-relaxed">Saniyeler içinde başlayın. Sıfır kurulum süresiyle projelerinizi anında hayata geçirin.</p>
        </div>
        <div class="p-6 bg-white rounded-2xl border border-zinc-200 transition duration-300 hover:shadow-lg">
          <div class="w-12 h-12 rounded-xl bg-cyan-100 text-cyan-600 font-extrabold flex items-center justify-center text-2xl mb-4">🔒</div>
          <h3 class="text-lg font-bold text-zinc-800 mb-2">Güvenli ve Şifreli</h3>
          <p class="text-zinc-500 text-sm leading-relaxed">Verileriniz banka düzeyinde uçtan uca şifrelenir. %99.9 kesintisiz uptime garantisi.</p>
        </div>
        <div class="p-6 bg-white rounded-2xl border border-zinc-200 transition duration-300 hover:shadow-lg">
          <div class="w-12 h-12 rounded-xl bg-fuchsia-100 text-fuchsia-600 font-extrabold flex items-center justify-center text-2xl mb-4">🤖</div>
          <h3 class="text-lg font-bold text-zinc-800 mb-2">Yapay Zeka Yardımı</h3>
          <p class="text-zinc-500 text-sm leading-relaxed">Yapay zeka asistanı yardımıyla tasarımlarınızı, metinlerinizi otomatik oluşturun.</p>
        </div>
      </div>
    </div>`,

    testimonials: `<div class="testimonials py-16 px-8 bg-zinc-950 text-white rounded-3xl border border-zinc-800">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <h2 class="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent mb-3">Müşterilerimiz Ne Diyor?</h2>
        <p class="text-zinc-500 text-sm tracking-widest uppercase">500'den Fazla Mutlu Şirketten Yorumlar</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div class="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-col">
          <div class="text-amber-400 text-sm mb-4">★★★★★</div>
          <p class="text-zinc-300 text-sm italic mb-6 leading-relaxed">"Bu platform işimizi tamamen değiştirdi. Artık ekibimiz 3 kat daha verimli çalışıyor. Kesinlikle tavsiye ederim."</p>
          <div class="flex items-center gap-4 mt-auto">
            <div class="w-10 h-10 rounded-full bg-violet-600 flex items-center justify-center font-bold text-sm">AK</div>
            <div>
              <div class="text-sm font-bold">Ayşe Kaya</div>
              <div class="text-xs text-zinc-500">CEO, TechStart TR</div>
            </div>
          </div>
        </div>
        <div class="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-col">
          <div class="text-amber-400 text-sm mb-4">★★★★★</div>
          <p class="text-zinc-300 text-sm italic mb-6 leading-relaxed">"Fiyat-performans açısından piyasanın en iyisi. Müşteri desteği de inanılmaz hızlı ve çözüm odaklı."</p>
          <div class="flex items-center gap-4 mt-auto">
            <div class="w-10 h-10 rounded-full bg-cyan-600 flex items-center justify-center font-bold text-sm">MY</div>
            <div>
              <div class="text-sm font-bold">Mehmet Yılmaz</div>
              <div class="text-xs text-zinc-500">CTO, DigitalWave</div>
            </div>
          </div>
        </div>
        <div class="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-col">
          <div class="text-amber-400 text-sm mb-4">★★★★★</div>
          <p class="text-zinc-300 text-sm italic mb-6 leading-relaxed">"6 ay içinde gelirimiz %240 arttı. Bu araçlar olmadan bugünkü büyümemizi hayal edemezdim."</p>
          <div class="flex items-center gap-4 mt-auto">
            <div class="w-10 h-10 rounded-full bg-fuchsia-600 flex items-center justify-center font-bold text-sm">SD</div>
            <div>
              <div class="text-sm font-bold">Selin Demir</div>
              <div class="text-xs text-zinc-500">Growth Specialist</div>
            </div>
          </div>
        </div>
      </div>
    </div>`,

    ctabanner: `<div class="cta-banner py-16 px-8 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 text-white rounded-3xl text-center shadow-xl shadow-fuchsia-600/10">
      <h2 class="text-3xl sm:text-5xl font-black mb-4 tracking-tight leading-none">Bugün Başlayın. Tamamen Ücretsiz.</h2>
      <p class="text-zinc-100 text-base sm:text-lg max-w-xl mx-auto mb-8 font-light">Kredi kartı gerekmez. 14 gün sınırsız süreyle Pro özellikleri deneyin.</p>
      <button class="px-8 py-4 bg-white hover:bg-zinc-100 text-violet-700 font-extrabold rounded-xl shadow-lg transition duration-300 transform hover:scale-[1.03] cursor-pointer">
        Hemen Ücretsiz Dene →
      </button>
    </div>`,

    techhero: `<div class="tech-hero py-16 px-8 bg-zinc-950 text-white rounded-3xl border border-zinc-800">
      <div class="flex items-center justify-between border-b border-zinc-800 pb-6 mb-10">
        <div class="text-lg font-black tracking-widest text-violet-400">NEXUS.AI</div>
        <div class="flex gap-4 text-xs font-semibold text-zinc-400">
          <span>Ürün</span><span>Çözümler</span><span>Fiyatlar</span>
        </div>
      </div>
      <div class="text-center max-w-2xl mx-auto py-10">
        <div class="inline-block px-4 py-1 bg-violet-950 border border-violet-800 rounded-full text-[10px] sm:text-xs text-violet-300 tracking-wider mb-6 font-bold uppercase">✦ YENİ NESİL ANALİTİK</div>
        <h2 class="text-3xl sm:text-5xl font-black mb-6 bg-gradient-to-r from-white via-zinc-200 to-violet-400 bg-clip-text text-transparent">Geleceği Bugün İnşa Et</h2>
        <p class="text-zinc-500 text-sm sm:text-base leading-relaxed mb-8">Gelişmiş yapay zeka ve otomatik veri analiz araçlarımızla tüm projelerinizi saniyeler içinde hızlandırın.</p>
        <button class="px-8 py-3.5 bg-violet-600 hover:bg-violet-700 text-white text-sm font-extrabold rounded-lg transition duration-300 cursor-pointer">Ücretsiz Keşfe Başla</button>
      </div>
    </div>`,

    restaurant: `<div class="restaurant py-16 px-8 bg-amber-950/20 border border-amber-900/30 rounded-3xl text-amber-100">
      <div class="text-center mb-12">
        <span class="text-amber-500/80 text-xs tracking-widest uppercase font-semibold">İstanbul · Şık ve Doğal</span>
        <h2 class="text-4xl sm:text-5xl font-serif text-amber-100 mt-2 font-black">La Maison</h2>
        <div class="w-12 h-[1px] bg-amber-500/50 my-4 mx-auto"></div>
        <p class="text-xs tracking-widest text-amber-400/80 uppercase">Fransız Mutfağı & Özel Sunumlar</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div class="flex justify-between items-start border-b border-amber-900/20 pb-4">
          <div><h4 class="font-bold text-amber-200 text-lg">Kuzu Güveç</h4><p class="text-zinc-400 text-xs">Bademli sos, fırınlanmış taze baharatlı sebzeler</p></div>
          <span class="text-amber-400 font-bold">₺320</span>
        </div>
        <div class="flex justify-between items-start border-b border-amber-900/20 pb-4">
          <div><h4 class="font-bold text-amber-200 text-lg">Levrek Carpaccio</h4><p class="text-zinc-400 text-xs">Kapari taneleri, sızma zeytinyağı, limet</p></div>
          <span class="text-amber-400 font-bold">₺280</span>
        </div>
        <div class="flex justify-between items-start border-b border-amber-900/20 pb-4">
          <div><h4 class="font-bold text-amber-200 text-lg">Mantar Sote</h4><p class="text-zinc-400 text-xs">Özel tereyağlı sos, kekik yaprakları</p></div>
          <span class="text-amber-400 font-bold">₺180</span>
        </div>
        <div class="flex justify-between items-start border-b border-amber-900/20 pb-4">
          <div><h4 class="font-bold text-amber-200 text-lg">Crème Brûlée</h4><p class="text-zinc-400 text-xs">Fırınlanmış çıtır karamel, vanilin özütü</p></div>
          <span class="text-amber-400 font-bold">₺150</span>
        </div>
      </div>
    </div>`,

    barber: `<div class="barbershop py-16 px-8 bg-zinc-950 text-white rounded-3xl border border-zinc-800">
      <div class="flex justify-between items-center border-b border-amber-500/20 pb-4 mb-8">
        <span class="font-serif text-xl text-amber-400 font-black">ROYAL CUT</span>
        <span class="text-[10px] text-amber-500/60 tracking-wider">EST. 1998</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
        <div>
          <h3 class="text-3xl sm:text-4xl font-extrabold mb-4 font-serif leading-tight">Grooming Masterclass</h3>
          <p class="text-zinc-400 text-sm mb-6 leading-relaxed">Sakal tıraşı, kesim ve saç tasarımı konusunda ödüllü ustalarımızla kendinizi özel hissedin.</p>
          <button class="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold text-xs sm:text-sm rounded transition cursor-pointer">HEMEN RANDEVU AL</button>
        </div>
        <div class="h-64 rounded-xl border border-amber-500/20 bg-zinc-900/60 flex items-center justify-center text-4xl shadow-inner shadow-amber-500/5">💈</div>
      </div>
    </div>`,

    ekip: `<div class="ekip py-12 px-8 bg-white border border-zinc-200 rounded-3xl text-zinc-950">
      <div class="flex justify-center gap-6 mb-10 border-b border-zinc-100 pb-5">
        <span class="font-semibold text-zinc-700 hover:text-violet-600 cursor-pointer">Ana Sayfa</span>
        <span class="font-semibold text-zinc-700 hover:text-violet-600 cursor-pointer">Hizmetler</span>
        <span class="font-semibold text-zinc-700 hover:text-violet-600 cursor-pointer">Portfolyo</span>
      </div>
      <div class="p-12 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-center">
        <h3 class="text-4xl sm:text-5xl font-black mb-4">Küresel Dijital Ekibimiz</h3>
        <p class="text-violet-100 text-base max-w-lg mx-auto">Tasarım, geliştirme ve büyüme odaklı geniş ekibimizle yenilikçi işler üretiyoruz.</p>
      </div>
    </div>`,

    gym: `<div class="gym py-16 px-8 bg-zinc-950 text-white rounded-3xl border border-emerald-950">
      <div class="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <div class="text-emerald-400 text-xs font-bold tracking-widest uppercase mb-2">// ELITE FITNESS CLUB</div>
          <h3 class="text-4xl sm:text-5xl font-black mb-4 tracking-tight leading-none">Sınırları <span class="text-emerald-400">Ortadan Kaldır!</span></h3>
          <p class="text-zinc-400 text-sm max-w-sm mb-6 leading-relaxed">Profesyonel ekipmanlar, bireysel programlar ve motivasyon dolu çalışma alanları ile hemen başla.</p>
          <button class="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-extrabold rounded-lg tracking-wide cursor-pointer text-sm">ÜYE OL VE BAŞLA →</button>
        </div>
        <div class="grid grid-cols-2 gap-4 w-full md:w-auto">
          <div class="p-6 bg-zinc-900 border border-zinc-800 rounded-xl text-center"><div class="text-2xl font-black text-emerald-400">1200+</div><div class="text-zinc-500 text-xs mt-1">Aktif Üye</div></div>
          <div class="p-6 bg-zinc-900 border border-zinc-800 rounded-xl text-center"><div class="text-2xl font-black text-emerald-400">20+</div><div class="text-zinc-500 text-xs mt-1">Uzman Eğitmen</div></div>
          <div class="p-6 bg-zinc-900 border border-zinc-800 rounded-xl text-center"><div class="text-2xl font-black text-emerald-400">40+</div><div class="text-zinc-500 text-xs mt-1">Grup Dersi</div></div>
          <div class="p-6 bg-zinc-900 border border-zinc-800 rounded-xl text-center"><div class="text-2xl font-black text-emerald-400">24/7</div><div class="text-zinc-500 text-xs mt-1">Açık Saat</div></div>
        </div>
      </div>
    </div>`,

    realestate: `<div class="realestate py-16 px-8 bg-stone-50 border border-stone-200 rounded-3xl text-stone-900">
      <div class="max-w-4xl mx-auto">
        <div class="inline-block px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded text-xs text-amber-700 uppercase tracking-widest font-bold mb-4">✓ PREMİUM GAYRİMENKUL</div>
        <h3 class="text-3xl sm:text-5xl font-serif mb-2 font-black leading-tight">Deniz Manzaralı Malikane</h3>
        <p class="text-lg font-bold text-amber-700 tracking-wide mb-8">₺125,000,000</p>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div class="p-4 bg-white rounded border border-stone-200"><div class="text-xs text-stone-400">Banyo</div><div class="text-lg font-bold">5 Banyo</div></div>
          <div class="p-4 bg-white rounded border border-stone-200"><div class="text-xs text-stone-400">Oda Sınıfı</div><div class="text-lg font-bold">6+2 Oda</div></div>
          <div class="p-4 bg-white rounded border border-stone-200"><div class="text-xs text-stone-400">Genişlik</div><div class="text-lg font-bold">750 m²</div></div>
          <div class="p-4 bg-white rounded border border-stone-200"><div class="text-xs text-stone-400">Park Yeri</div><div class="text-lg font-bold">3 Araç</div></div>
        </div>
      </div>
    </div>`,

    clinic: `<div class="clinic py-12 px-8 bg-sky-50 border border-sky-100 rounded-3xl text-sky-950">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl sm:text-4xl font-extrabold mb-3">Sağlıklı Yarınlar İçin Özel Bakım</h2>
        <p class="text-sky-800 text-sm sm:text-base leading-relaxed max-w-2xl">Modern laboratuvar, tanı ve tedavi araçlarımızla uzman hekim kadromuz her an yanınızda.</p>
        <button class="mt-6 px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-lg font-semibold tracking-wide cursor-pointer text-xs">Randevu Kaydı Oluştur</button>
      </div>
    </div>`,

    education: `<div class="education py-12 px-8 bg-violet-50 border border-violet-100 rounded-3xl text-violet-950">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl sm:text-4xl font-extrabold mb-3">Yeni Nesil Online Eğitim Platformu</h2>
        <p class="text-violet-800 text-sm sm:text-base leading-relaxed max-w-2xl">Video dersler, canlı projeler, alanında uzman akademisyenler ile sertifikalı eğitimler.</p>
        <button class="mt-6 px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-lg font-semibold tracking-wide cursor-pointer text-xs">Dersleri İncele</button>
      </div>
    </div>`,

    hero: `<div class="hero py-16 px-8 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl text-center">
      <h2 class="text-4xl sm:text-5xl font-black mb-4">Hoş Geldiniz! 👋</h2>
      <p class="text-zinc-100 text-base sm:text-lg mb-6 leading-relaxed max-w-lg mx-auto">WebBuilder platformu ile sürükle-bırak yöntemiyle harika tasarımları saniyeler içinde hayata geçirin.</p>
      <button class="px-6 py-3 bg-white text-violet-600 font-bold rounded-lg hover:bg-zinc-100 transition duration-300">Başlayalım →</button>
    </div>`,

    navbar: `<div class="navbar bg-white border border-zinc-200 p-4 rounded-xl flex items-center justify-between">
      <div class="font-extrabold text-lg sm:text-xl text-zinc-900">Markanız<span class="text-violet-600">.</span></div>
      <div class="flex items-center gap-4 text-xs sm:text-sm font-semibold text-zinc-600">
        <span class="hover:text-violet-600 cursor-pointer">Ana Sayfa</span>
        <span class="hover:text-violet-600 cursor-pointer">Hizmetler</span>
        <span class="hover:text-violet-600 cursor-pointer">Hakkımızda</span>
        <button class="px-3 py-1.5 bg-violet-600 hover:bg-violet-700 text-white rounded-md text-xs font-bold transition">İletişim</button>
      </div>
    </div>`,

    twocol: `<div class="twocol grid grid-cols-1 md:grid-cols-2 gap-8 py-12 bg-white rounded-2xl">
      <div class="p-8 bg-gradient-to-br from-violet-600 to-indigo-600 text-white rounded-xl flex flex-col justify-center">
        <h4 class="text-2xl font-black mb-3">Sol Taraf Şasi</h4>
        <p class="text-sm text-violet-100 leading-relaxed">Özel teklifler, marka detayları veya ana servis tanıtımınız burada çarpıcı bir şekilde sergilenir.</p>
      </div>
      <div class="p-8 flex flex-col justify-center border border-zinc-100 rounded-xl">
        <h4 class="text-2xl font-black text-zinc-800 mb-3">Sağ Taraf Şasi</h4>
        <p class="text-sm text-zinc-500 leading-relaxed">Markanızın yan özellikleri, listeleri veya e-bülten gibi dinamik alanları burada sunun.</p>
      </div>
    </div>`,

    threecol: `<div class="threecol grid grid-cols-1 md:grid-cols-3 gap-6 py-12 bg-zinc-50 rounded-2xl px-6">
      <div class="p-6 bg-white border border-zinc-200 rounded-xl text-center shadow-sm">
        <div class="text-3xl mb-3">🎯</div>
        <h5 class="font-bold text-zinc-800 mb-2">Hedef Belirleme</h5>
        <p class="text-zinc-500 text-xs leading-relaxed">Tüm projelerinizde doğru ve ölçülebilir adımlarla hedefinize hızla ulaşın.</p>
      </div>
      <div class="p-6 bg-white border border-zinc-200 rounded-xl text-center shadow-sm">
        <div class="text-3xl mb-3">💡</div>
        <h5 class="font-bold text-zinc-800 mb-2">Akıllı Öneriler</h5>
        <p class="text-zinc-500 text-xs leading-relaxed">Yapay zeka asistanınızla en yenilikçi çözümleri anında tasarlayın.</p>
      </div>
      <div class="p-6 bg-white border border-zinc-200 rounded-xl text-center shadow-sm">
        <div class="text-3xl mb-3">🚀</div>
        <h5 class="font-bold text-zinc-800 mb-2">Hızlı Ölçekleme</h5>
        <p class="text-zinc-500 text-xs leading-relaxed">Global trafiği kaldırabilecek, hızlandırılmış altyapıyla projeleri geliştirin.</p>
      </div>
    </div>`,

    stats: `<div class="stats bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-10 px-6 rounded-2xl">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div><div class="text-3xl sm:text-4xl font-extrabold">10M+</div><div class="text-xs text-violet-200 uppercase mt-1">Aktif Ziyaretçi</div></div>
        <div><div class="text-3xl sm:text-4xl font-extrabold">99.9%</div><div class="text-xs text-violet-200 uppercase mt-1">Uptime SLA</div></div>
        <div><div class="text-3xl sm:text-4xl font-extrabold">120+</div><div class="text-xs text-violet-200 uppercase mt-1">Hizmet Alan Ülke</div></div>
        <div><div class="text-3xl sm:text-4xl font-extrabold">4.9/5</div><div class="text-xs text-violet-200 uppercase mt-1">Müşteri Memnuniyeti</div></div>
      </div>
    </div>`,

    text: `<div class="text py-12 px-8 bg-white border border-zinc-200 rounded-2xl">
      <h3 class="text-2xl sm:text-3xl font-extrabold text-zinc-800 mb-4">Başlığınızı Buraya Ekleyin</h3>
      <p class="text-zinc-500 text-sm sm:text-base leading-relaxed">
        Paragraf metniniz burada yer almaktadır. Üzerine tıklayıp istediğiniz gibi değiştirebilirsiniz. Sınırsız sayıda yazı ve bilgi ekleyebilirsiniz.
      </p>
    </div>`,

    image: `<div class="image py-8 text-center bg-white border border-zinc-200 rounded-2xl flex items-center justify-center p-4">
      <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=500&fit=crop" class="rounded-xl max-w-full h-auto shadow-md max-h-[400px] object-cover" alt="Bileşen Görseli">
    </div>`,

    video: `<div class="video py-12 text-center bg-zinc-950 text-white rounded-2xl border border-zinc-800">
      <h4 class="text-xl font-bold mb-4">Nasıl Çalışır Videosu</h4>
      <div class="max-w-xl mx-auto aspect-video rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-4xl shadow-md cursor-pointer hover:border-violet-600 transition">
        ▶
      </div>
    </div>`,

    clients: `<div class="clients py-8 px-6 bg-zinc-50 rounded-xl border border-zinc-200">
      <div class="text-center font-bold text-xs text-zinc-400 uppercase tracking-widest mb-6">Bizi Tercih Eden Global Şirketler</div>
      <div class="flex flex-wrap items-center justify-center gap-10 text-zinc-400 font-extrabold text-sm sm:text-base">
        <span>ACME CORP</span><span>NEXUS GRP</span><span>SPARK CO</span><span>FLUX LTD</span><span>ORBIT</span>
      </div>
    </div>`,

    team: `<div class="team py-12 px-8 bg-white border border-zinc-200 rounded-2xl">
      <div class="text-center mb-8">
        <h3 class="text-2xl font-black text-zinc-900">Uzman Ekibimiz</h3>
        <p class="text-zinc-400 text-xs">Yenilikçi çözümler üretmek için bir aradayız.</p>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div><div class="w-16 h-16 rounded-full bg-violet-100 flex items-center justify-center text-2xl mx-auto mb-3">👩‍💻</div><h5 class="font-bold text-zinc-800">Ayşe Yılmaz</h5><p class="text-zinc-400 text-xs">Kurucu & CEO</p></div>
        <div><div class="w-16 h-16 rounded-full bg-sky-100 flex items-center justify-center text-2xl mx-auto mb-3">👨‍🎨</div><h5 class="font-bold text-zinc-800">Can Kaya</h5><p class="text-zinc-400 text-xs">Tasarım Lideri</p></div>
        <div><div class="w-16 h-16 rounded-full bg-fuchsia-100 flex items-center justify-center text-2xl mx-auto mb-3">👩‍🔬</div><h5 class="font-bold text-zinc-800">Selin Demir</h5><p class="text-zinc-400 text-xs">Yazılım Müdürü</p></div>
        <div><div class="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-2xl mx-auto mb-3">👨‍💼</div><h5 class="font-bold text-zinc-800">Mehmet Can</h5><p class="text-zinc-400 text-xs">Ürün Müdürü</p></div>
      </div>
    </div>`,

    faq: `<div class="faq py-12 px-8 bg-zinc-50 border border-zinc-200 rounded-2xl">
      <h3 class="text-2xl font-black text-zinc-900 text-center mb-8">Sıkça Sorulan Sorular</h3>
      <div class="space-y-4 max-w-2xl mx-auto">
        <div class="p-4 bg-white border border-zinc-200 rounded-lg">
          <h5 class="font-bold text-zinc-800">Ücretsiz Başlayabilir miyim?</h5>
          <p class="text-zinc-500 text-xs sm:text-sm mt-2">Evet! Starter planımız tamamen ücretsizdir ve kredi kartı gerektirmeden anında üye olabilirsiniz.</p>
        </div>
        <div class="p-4 bg-white border border-zinc-200 rounded-lg">
          <h5 class="font-bold text-zinc-800">API Desteği Var mı?</h5>
          <p class="text-zinc-500 text-xs sm:text-sm mt-2">Evet, pro planlarda gelişmiş REST ve Webhook entegrasyonu sunmaktayız.</p>
        </div>
      </div>
    </div>`,

    blog: `<div class="blog py-12 px-8 bg-white border border-zinc-200 rounded-2xl">
      <h3 class="text-2xl font-black text-zinc-900 text-center mb-8">Blog ve Güncellemeler</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="border border-zinc-150 rounded-xl overflow-hidden shadow-sm flex flex-col">
          <div class="h-40 bg-violet-600 flex items-center justify-center text-4xl text-white">📱</div>
          <div class="p-4 flex-1 flex flex-col justify-between">
            <div><span class="text-[10px] text-violet-600 font-bold uppercase tracking-wider">Teknoloji</span><h5 class="font-bold text-zinc-800 text-base mt-1 mb-2">Web Geliştirme Trenleri</h5><p class="text-zinc-500 text-xs">2026'da hayata geçecek en popüler teknolojilere genel bakış.</p></div>
            <div class="text-[10px] text-zinc-400 mt-4">23 Mayıs 2026</div>
          </div>
        </div>
        <div class="border border-zinc-150 rounded-xl overflow-hidden shadow-sm flex flex-col">
          <div class="h-40 bg-cyan-600 flex items-center justify-center text-4xl text-white">📈</div>
          <div class="p-4 flex-1 flex flex-col justify-between">
            <div><span class="text-[10px] text-cyan-600 font-bold uppercase tracking-wider">Pazarlama</span><h5 class="font-bold text-zinc-800 text-base mt-1 mb-2">Gelirlerinizi 2x Artırın</h5><p class="text-zinc-500 text-xs">Analitik verileri kullanarak müşteriyi dönüşüme yönlendirme yolları.</p></div>
            <div class="text-[10px] text-zinc-400 mt-4">12 Mayıs 2026</div>
          </div>
        </div>
        <div class="border border-zinc-150 rounded-xl overflow-hidden shadow-sm flex flex-col">
          <div class="h-40 bg-fuchsia-600 flex items-center justify-center text-4xl text-white">⚙️</div>
          <div class="p-4 flex-1 flex flex-col justify-between">
            <div><span class="text-[10px] text-fuchsia-600 font-bold uppercase tracking-wider">Güncelleme</span><h5 class="font-bold text-zinc-800 text-base mt-1 mb-2">v2.0 Yayında!</h5><p class="text-zinc-500 text-xs">Tamamen yenilenmiş UI ve sürükle bırak araçlarımız hakkında detaylar.</p></div>
            <div class="text-[10px] text-zinc-400 mt-4">1 Mayıs 2026</div>
          </div>
        </div>
      </div>
    </div>`,

    contact: `<div class="contact grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden border border-zinc-200">
      <div class="p-8 bg-zinc-950 text-white flex flex-col justify-center">
        <h4 class="text-2xl font-black mb-3">Bizimle İletişime Geçin</h4>
        <p class="text-zinc-400 text-sm mb-6">Her türlü sorunuz veya kurumsal talebiniz için formu doldurmanız yeterli.</p>
        <div class="space-y-3 text-xs sm:text-sm text-zinc-300">
          <div>📧 info@sirketiniz.com</div>
          <div>📞 +90 (212) 555 0100</div>
          <div>📍 Levent, İstanbul / Türkiye</div>
        </div>
      </div>
      <div class="p-8 bg-white flex flex-col justify-center">
        <h4 class="text-xl font-bold text-zinc-900 mb-4">Mesaj Gönderin</h4>
        <div class="space-y-3">
          <input type="text" placeholder="Adınız Soyadınız" class="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-lg text-sm">
          <input type="email" placeholder="E-posta Adresiniz" class="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-lg text-sm">
          <textarea placeholder="Sorunuz veya mesajınız..." class="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-lg text-sm min-h-[100px]"></textarea>
          <button class="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-lg font-bold text-sm">Gönder →</button>
        </div>
      </div>
    </div>`,

    footer: `<div class="footer rounded-2xl bg-zinc-950 text-zinc-400 border border-zinc-900">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 p-12-notReally py-10 px-8">
        <div>
          <div class="text-white font-extrabold text-lg mb-3">WebBuilder Pro</div>
          <p class="text-xs text-zinc-500 leading-relaxed max-w-xs">En iyi tasarımları tek bir kodsuz platformda hayata geçirin.</p>
        </div>
        <div>
          <div class="text-white text-xs font-bold uppercase tracking-widest mb-3">Ürün</div>
          <div class="space-y-2 text-xs">
            <div>Özellikler</div><div>Fiyatlar</div><div>Entegrasyon</div>
          </div>
        </div>
        <div>
          <div class="text-white text-xs font-bold uppercase tracking-widest mb-3">Kaynaklar</div>
          <div class="space-y-2 text-xs">
            <div>Dökümanlar</div><div>Yardım Merkezi</div><div>Durum</div>
          </div>
        </div>
        <div>
          <div class="text-white text-xs font-bold uppercase tracking-widest mb-3">Şirket</div>
          <div class="space-y-2 text-xs">
            <div>Hakkımızda</div><div>Ortaklar</div><div>İletişim</div>
          </div>
        </div>
      </div>
      <div class="bg-zinc-900/50 py-5 px-8 flex justify-between items-center text-xs text-zinc-500">
        <div>© 2026 WebBuilder Pro. Tüm hakları saklıdır.</div>
        <div class="flex gap-4">🐦 📘 📸 💼</div>
      </div>
    </div>`,

    gallery: `<div class="gallery py-16 px-8 bg-zinc-100 rounded-2xl">
      <h3 class="text-2xl sm:text-3xl font-black text-center mb-8">Görsel Galerisi</h3>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div class="h-48 bg-zinc-300 rounded-xl overflow-hidden flex items-center justify-center text-4xl">🎑</div>
        <div class="h-48 bg-zinc-300 rounded-xl overflow-hidden flex items-center justify-center text-4xl">🌉</div>
        <div class="h-48 bg-zinc-300 rounded-xl overflow-hidden flex items-center justify-center text-4xl">🏙️</div>
        <div class="h-48 bg-zinc-300 rounded-xl overflow-hidden flex items-center justify-center text-4xl">🌌</div>
        <div class="h-48 bg-zinc-300 rounded-xl overflow-hidden flex items-center justify-center text-4xl">🌅</div>
        <div class="h-48 bg-zinc-300 rounded-xl overflow-hidden flex items-center justify-center text-4xl">⛱️</div>
      </div>
    </div>`,

    timeline: `<div class="timeline py-12 px-6 bg-white border border-zinc-200 rounded-2xl">
      <h3 class="text-2xl font-black text-center mb-8">Zaman Çizelgesi</h3>
      <div class="space-y-8 max-w-md mx-auto relative before:absolute before:top-0 before:bottom-0 before:left-4 before:w-[2px] before:bg-violet-200">
        <div class="relative pl-10">
          <div class="absolute left-[9px] top-1.5 w-4 h-4 rounded-full bg-violet-600 border-4 border-white box-content"></div>
          <h5 class="font-bold text-zinc-800">Q1 2026: Fikir & Altyapı</h5>
          <p class="text-zinc-500 text-xs mt-1">Platformun tasarım ve temel kod yapısının kurulması.</p>
        </div>
        <div class="relative pl-10">
          <div class="absolute left-[9px] top-1.5 w-4 h-4 rounded-full bg-violet-600 border-4 border-white box-content"></div>
          <h5 class="font-bold text-zinc-800">Q2 2026: Beta Lansmanı</h5>
          <p class="text-zinc-500 text-xs mt-1">İlk kullanıcı testlerinin yapılması ve veri dashboard entegrasyonu.</p>
        </div>
        <div class="relative pl-10">
          <div class="absolute left-[9px] top-1.5 w-4 h-4 rounded-full bg-violet-600 border-4 border-white box-content"></div>
          <h5 class="font-bold text-zinc-800">Q3 2026: Global Genişleme</h5>
          <p class="text-zinc-500 text-xs mt-1">Çoklu dil, yerel veritabanı desteğiyle global satış kanalları.</p>
        </div>
      </div>
    </div>`,

    tabs: `<div class="tabs py-12 px-8 bg-zinc-50 border border-zinc-200 rounded-2xl">
      <div class="flex border-b border-zinc-200 gap-4 mb-6">
        <button class="tabs-btn py-3 px-6 border-b-2 border-violet-600 text-violet-600 font-bold active" data-tab="0">Bileşenler</button>
        <button class="tabs-btn py-3 px-6 border-b-2 border-transparent text-zinc-500 font-semibold" data-tab="1">Fiyatlandırma</button>
        <button class="tabs-btn py-3 px-6 border-b-2 border-transparent text-zinc-500 font-semibold" data-tab="2">Üyelik</button>
      </div>
      <div class="p-6 bg-white border border-zinc-200 rounded-xl">
        <h4 class="tabs-title text-xl font-bold text-zinc-800 mb-2">Esnek Bileşen Altyapısı</h4>
        <p class="tabs-desc text-zinc-500 text-sm leading-relaxed">İhtiyacınız olan her türlü görsel, metin, saat ve geri sayım aracına tek tıkla ulaşın.</p>
      </div>
    </div>`,

    accordion: `<div class="accordion py-12 px-8 bg-white border border-zinc-200 rounded-2xl">
      <h3 class="text-2xl font-black text-center mb-8">Sıkça Sorulan Sorular</h3>
      <div class="space-y-3 max-w-2xl mx-auto">
        <div class="border border-zinc-200 rounded-xl overflow-hidden">
          <div class="p-4 bg-zinc-50 font-bold text-zinc-800 cursor-pointer flex justify-between items-center">
            <span>❓ Nasıl ücretsiz başlarım?</span><span>＋</span>
          </div>
          <div class="p-4 text-xs text-zinc-500 leading-relaxed border-t border-zinc-200 bg-white">
            Starter planımıza üye olmak için herhangi bir ücret veya kredi kartı gerekmez. Kaydol ve anında tasarla!
          </div>
        </div>
      </div>
    </div>`,

    cards: `<div class="cards py-12 px-6 bg-zinc-50 rounded-2xl">
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div class="p-6 bg-white rounded-xl border border-zinc-150 text-center">
          <div class="text-3xl mb-2">⚡</div>
          <h5 class="font-bold text-zinc-800">Ultra Hızlı</h5>
          <p class="text-zinc-500 text-[10px] mt-1">Süper hızlı çalışma hızı.</p>
        </div>
        <div class="p-6 bg-white rounded-xl border border-zinc-150 text-center">
          <div class="text-3xl mb-2">💎</div>
          <h5 class="font-bold text-zinc-800">Premium</h5>
          <p class="text-zinc-500 text-[10px] mt-1">Gelişmiş üst seviye özellikler.</p>
        </div>
        <div class="p-6 bg-white rounded-xl border border-zinc-150 text-center">
          <div class="text-3xl mb-2">🔒</div>
          <h5 class="font-bold text-zinc-800">Güvenli</h5>
          <p class="text-zinc-500 text-[10px] mt-1">Verileriniz ve şifreleme güvende.</p>
        </div>
        <div class="p-6 bg-white rounded-xl border border-zinc-150 text-center">
          <div class="text-3xl mb-2">✈️</div>
          <h5 class="font-bold text-zinc-800">Global</h5>
          <p class="text-zinc-500 text-[10px] mt-1">Çoklu dil ve yerel destek.</p>
        </div>
      </div>
    </div>`,

    newsletter: `<div class="newsletter py-12 px-8 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl text-center">
      <h3 class="text-2xl sm:text-3xl font-extrabold mb-2">E-bültenimize Abone Olun</h3>
      <p class="text-violet-100 text-sm max-w-md mx-auto mb-6">En son güncellemeler, indirimler ve yeni bileşenler doğrudan mail kutunuza gelsin.</p>
      <div class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <input type="email" placeholder="E-posta Adresiniz" class="p-3 bg-white text-zinc-950 rounded-xl text-sm border-none flex-1">
        <button class="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl font-bold text-sm cursor-pointer">Abone Ol</button>
      </div>
    </div>`,

    slider: `<div class="slider py-12 bg-zinc-150 rounded-2xl flex flex-col items-center justify-center p-4">
      <div class="w-full max-w-xl h-64 rounded-2xl bg-gradient-to-tr from-violet-600 to-fuchsia-600 flex items-center justify-center text-5xl">🎠</div>
      <div class="flex gap-2 mt-4"><span class="w-2.5 h-2.5 bg-violet-600 rounded-full"></span><span class="w-2.5 h-2.5 bg-zinc-300 rounded-full"></span><span class="w-2.5 h-2.5 bg-zinc-300 rounded-full"></span></div>
    </div>`,

    counter: `<div class="counter py-12 bg-white rounded-2xl border border-zinc-200">
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center max-w-4xl mx-auto">
        <div><div class="text-3xl sm:text-4xl font-extrabold text-violet-600">500+</div><div class="text-xs text-zinc-500 uppercase mt-1">Mutlu Şirket</div></div>
        <div><div class="text-3xl sm:text-4xl font-extrabold text-violet-600">10,000+</div><div class="text-xs text-zinc-500 uppercase mt-1">Bireysel Üye</div></div>
        <div><div class="text-3xl sm:text-4xl font-extrabold text-violet-600">99.9%</div><div class="text-xs text-zinc-500 uppercase mt-1">Hizmet Süresi</div></div>
        <div><div class="text-3xl sm:text-4xl font-extrabold text-violet-600">24/7</div><div class="text-xs text-zinc-500 uppercase mt-1">Canlı Destek</div></div>
      </div>
    </div>`,

    map: `<div class="map py-12 px-8 bg-zinc-100 rounded-2xl text-center">
      <h3 class="text-2xl font-black mb-4">📍 Merkez Ofisimiz</h3>
      <div class="h-64 rounded-xl bg-zinc-200 border border-zinc-300 flex items-center justify-center text-5xl">🗺️</div>
      <p class="text-xs text-zinc-500 mt-3">Beşiktaş, İstanbul / Türkiye</p>
    </div>`,

    social: `<div class="social py-10 px-8 bg-white border border-zinc-200 rounded-2xl text-center">
      <h3 class="text-xl font-bold text-zinc-800 mb-6">Sosyal Medyadan Takip Edin</h3>
      <div class="flex items-center justify-center gap-4">
        <span class="w-12 h-12 rounded-full bg-zinc-100 hover:bg-zinc-200 font-extrabold flex items-center justify-center text-xl cursor-pointer">🐦</span>
        <span class="w-12 h-12 rounded-full bg-zinc-100 hover:bg-zinc-200 font-extrabold flex items-center justify-center text-xl cursor-pointer">📘</span>
        <span class="w-12 h-12 rounded-full bg-zinc-100 hover:bg-zinc-200 font-extrabold flex items-center justify-center text-xl cursor-pointer">📸</span>
        <span class="w-12 h-12 rounded-full bg-zinc-100 hover:bg-zinc-200 font-extrabold flex items-center justify-center text-xl cursor-pointer">💼</span>
      </div>
    </div>`,

    livecounter: `<div class="livecounter py-8 px-6 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-center rounded-2xl duration-300 transform hover:scale-[1.01]">
      <h5 class="font-bold text-sm sm:text-base text-zinc-200 mb-1">Anlık İndirme Sayısı</h5>
      <h2 class="text-4xl sm:text-5xl font-black tracking-wider leading-none">1,248,932</h2>
      <p class="text-[10px] text-blue-200/80 mt-2">● Real-time live status updates</p>
    </div>`,

    interactivebutton: `<div class="interactivebutton py-10 text-center">
      <button class="px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-extrabold rounded-full text-base sm:text-lg cursor-pointer shadow-lg shadow-indigo-600/20 transform active:scale-95 transition-all">
        Hemen Başla ✨
      </button>
    </div>`,

    messageform: `<div class="messageform p-8 bg-white border border-zinc-200 rounded-2xl max-w-lg mx-auto">
      <h4 class="text-xl font-bold text-zinc-800 mb-4">Mesaj Gönder Formu</h4>
      <input type="text" placeholder="Adınız Soyadınız" class="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-lg text-sm mb-3">
      <textarea placeholder="Mesajınız..." class="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-lg text-sm min-h-[100px] mb-3"></textarea>
      <button class="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-lg text-sm">Gönder</button>
    </div>`,

    liveclock: `<div class="liveclock py-8 px-6 bg-zinc-950 text-white text-center rounded-xl border border-zinc-800">
      <h5 class="text-xs text-zinc-500 uppercase tracking-widest mb-1">Anlık Zaman</h5>
      <div class="live-clock-value text-4xl sm:text-5xl font-extrabold tracking-widest text-cyan-400" data-role="clock-value">
        12:00:00
      </div>
    </div>`,

    countdown: `<div class="countdown py-8 px-6 bg-zinc-900 text-white text-center rounded-xl border border-zinc-800">
      <h5 class="text-xs text-zinc-500 uppercase tracking-widest mb-2 font-bold tracking-wider">Kampanya Sona Eriyor!</h5>
      <div class="countdown-value text-3xl sm:text-4xl font-black text-amber-400 font-mono tracking-widest" data-role="countdown-value">
        00 : 00 : 00 : 00
      </div>
    </div>`,

    socialstats: `<div class="socialstats py-10 px-6 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-xl text-center">
      <div class="grid grid-cols-3 gap-4">
        <div><div class="text-2xl font-black">125K</div><div class="text-[10px] text-violet-200">Instagram</div></div>
        <div><div class="text-2xl font-black">2.5M</div><div class="text-[10px] text-violet-200">YouTube</div></div>
        <div><div class="text-2xl font-black">86K</div><div class="text-[10px] text-violet-200">X (Twitter)</div></div>
      </div>
    </div>`,

    chatbubble: `<div class="chatbubble p-6 bg-slate-100 rounded-2xl max-w-sm ml-auto">
      <div class="p-3 bg-white border border-zinc-200 rounded-xl text-xs sm:text-sm text-zinc-700 shadow-sm mb-2">
        👋 Merhaba! Yardımcı olabilir miyim?
      </div>
      <div class="p-3 bg-emerald-100 text-emerald-950 rounded-xl text-xs sm:text-sm shadow-sm">
        Harika! Fiyat teklifi isteyecektim.
      </div>
    </div>`,

    progressbar: `<div class="progressbar py-10 px-8 bg-white border border-zinc-200 rounded-2xl">
      <div class="flex justify-between text-xs text-zinc-500 mb-2 font-semibold">
        <span>Geliştirme Durumu</span><span>72%</span>
      </div>
      <div class="h-3 bg-zinc-200 rounded-full overflow-hidden">
        <div class="h-full bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full" style="width: 72%"></div>
      </div>
    </div>`,

    emailcapture: `<div class="emailcapture py-10 px-6 bg-indigo-950 text-white rounded-2xl text-center border border-indigo-900">
      <h4 class="font-bold text-lg mb-2">Özel Bültene Kayıt</h4>
      <div class="flex gap-2 max-w-sm mx-auto mt-4">
        <input placeholder="E-posta" class="p-2.5 bg-white text-zinc-950 rounded-lg text-xs sm:text-sm border-none flex-1">
        <button class="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition">Abone Ol</button>
      </div>
    </div>`,

    videoplayer: `<div class="videoplayer p-4 bg-zinc-950 text-white rounded-2xl border border-zinc-800">
      <div class="text-center text-xs text-zinc-400 mb-3">Tanıtım Filmi</div>
      <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" class="w-full aspect-video rounded-xl border-none" allowfullscreen></iframe>
    </div>`,

    loginpanel: `<div class="loginpanel max-w-sm mx-auto p-8 bg-white border border-zinc-200 rounded-2xl shadow-sm">
      <h3 class="text-xl font-bold text-zinc-900 mb-2">Giriş Yap</h3>
      <p class="text-zinc-500 text-xs mb-6">Bilgilerinizi girerek portalınıza erişin.</p>
      <input placeholder="E-posta" type="email" class="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-lg text-sm mb-3">
      <input placeholder="Şifre" type="password" class="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-lg text-sm mb-4">
      <button class="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-lg text-sm transition">Giriş Yap</button>
    </div>`,

    signupform: `<div class="signupform max-w-md mx-auto p-8 bg-white border border-zinc-200 rounded-2xl shadow-sm">
      <h3 class="text-xl font-bold text-zinc-900 mb-2">Yeni Hesap Oluştur</h3>
      <p class="text-zinc-500 text-xs mb-6">14 gün ücretsiz Starter denemesi için kaydolun.</p>
      <input placeholder="Ad Soyad" type="text" class="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-lg text-sm mb-3">
      <input placeholder="E-posta adresi" type="email" class="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-lg text-sm mb-3">
      <input placeholder="Şifre" type="password" class="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-lg text-sm mb-4">
      <button class="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-sm transition">Kaydı Tamamla</button>
    </div>`,

    featurelist: `<div class="featurelist p-6 bg-slate-50 rounded-2xl border border-slate-200/50">
      <h4 class="font-extrabold text-zinc-800 text-base mb-4">Temel Avantajlar</h4>
      <ul class="space-y-3 text-xs sm:text-sm text-zinc-600 font-medium">
        <li class="flex items-center gap-2"><span class="text-emerald-500 font-extrabold">✓</span> Hızlı ve kolay entegrasyon</li>
        <li class="flex items-center gap-2"><span class="text-emerald-500 font-extrabold">✓</span> Ölçeklenebilir yüksek güvenlikli şifreli altyapı</li>
        <li class="flex items-center gap-2"><span class="text-emerald-500 font-extrabold">✓</span> Kesintisiz SLA ve 7/24 uzman teknik yardım</li>
      </ul>
    </div>`,

    kpirow: `<div class="kpirow grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-zinc-900 border border-zinc-800 text-white rounded-xl text-center shadow-lg">
      <div><div class="text-3xl font-black text-violet-400">24K</div><div class="text-[10px] text-zinc-500 mt-1">Günlük Ziyaret</div></div>
      <div><div class="text-3xl font-black text-cyan-400">%3.2</div><div class="text-[10px] text-zinc-500 mt-1">Dönüşüm Oranı</div></div>
      <div><div class="text-3xl font-black text-emerald-400">4.9</div><div class="text-[10px] text-zinc-500 mt-1">Kullanıcı Skoru</div></div>
      <div><div class="text-3xl font-black text-fuchsia-400">99.9</div><div class="text-[10px] text-zinc-500 mt-1">Uptime SLA</div></div>
    </div>`,

    roadmap: `<div class="roadmap p-8 bg-white border border-zinc-200 rounded-2xl">
      <h4 class="font-black text-zinc-800 text-lg mb-4">Yol Haritası</h4>
      <div class="space-y-4 text-xs sm:text-sm">
        <div class="flex gap-4">
          <span class="text-violet-600 font-bold">1</span>
          <div><h5 class="font-bold text-zinc-700">Q1: MVP Altyapı Geliştirme</h5><p class="text-zinc-500 text-xs">Platformun tüm ana özellikleriyle kurulması.</p></div>
        </div>
        <div class="flex gap-4">
          <span class="text-violet-600 font-bold">2</span>
          <div><h5 class="font-bold text-zinc-700">Q2: Entegrasyon Paneli</h5><p class="text-zinc-500 text-xs">Zapier, Slack vb. entegrasyon listesinin tamamı.</p></div>
        </div>
      </div>
    </div>`,

    eventcard: `<div class="eventcard p-6 bg-gradient-to-br from-cyan-50 to-indigo-50 border border-cyan-100 rounded-2xl">
      <h4 class="text-xl sm:text-2xl font-extrabold text-indigo-950 mb-2">Growth Summit 2026</h4>
      <p class="text-indigo-900 text-xs sm:text-sm mb-4 leading-relaxed">12 Haziran, İstanbul'da gerçekleşecek en büyük iş geliştirme ve network webinarına katılın.</p>
      <button class="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold cursor-pointer">Ücretsiz Rezervasyon Yap</button>
    </div>`,

    comparisontable: `<div class="comparisontable p-6 bg-white border border-zinc-200 rounded-2xl">
      <div class="grid grid-cols-3 gap-2 font-bold text-center text-xs sm:text-sm text-zinc-700 border-b border-zinc-200 pb-2 mb-2">
        <div class="text-left font-extrabold">Özellik</div><div>Starter</div><div>Pro</div>
      </div>
      <div class="grid grid-cols-3 gap-2 text-center text-xs sm:text-sm text-zinc-500 border-b border-zinc-150 py-2">
        <div class="text-left font-semibold text-zinc-700">API Entegrasyon</div><div>-</div><div>Var</div>
      </div>
      <div class="grid grid-cols-3 gap-2 text-center text-xs sm:text-sm text-zinc-500 border-b border-zinc-150 py-2">
        <div class="text-left font-semibold text-zinc-700">7/24 Teknik Destek</div><div>Mail</div><div>Öncelikli Canlı</div>
      </div>
    </div>`,

    testimonialcarousel: `<div class="testimonialcarousel py-10 px-8 bg-zinc-950 text-white text-center rounded-2xl border border-zinc-800">
      <p class="text-lg sm:text-xl font-medium italic text-zinc-200 mb-4">"Ekibimiz bu harika araçla üretim hızını ikiye katlamayı başardı."</p>
      <div class="text-xs text-violet-400 uppercase tracking-wider font-bold">- Teknoloji Lideri, Spark Co</div>
    </div>`,

    seoblock: `<div class="seoblock p-6 bg-gradient-to-r from-amber-500/10 to-fuchsia-500/5 border border-amber-500/40 rounded-2xl shadow-md">
      <div class="flex items-center gap-3 mb-4">
        <div class="w-9 h-9 rounded-lg bg-gradient-to-r from-amber-500 to-fuchsia-500 flex items-center justify-center text-xl">🔍</div>
        <div>
          <h5 class="font-extrabold text-sm text-white">SEO Optilizasyon Modülü</h5>
          <div class="text-amber-500 text-[10px] uppercase font-bold tracking-wider">ULTRA MEGA</div>
        </div>
        <div class="ml-auto bg-amber-500/15 border border-amber-500/40 rounded-full px-3 py-0.5 text-[10px] text-amber-500 font-bold">Aktif</div>
      </div>
      <div class="space-y-3 text-xs">
        <div>
          <label class="text-zinc-500 text-[10px] font-bold block mb-1">Arama Motoru Başlığı</label>
          <input type="text" class="w-full bg-zinc-900 border border-amber-500/30 rounded-lg p-2.5 text-white font-bold" value="Harika Web Sitem • Dönüşüm Odaklı Ajans">
        </div>
        <div>
          <label class="text-zinc-500 text-[10px] font-bold block mb-1">Meta Açıklaması (160 Karakter Sınırı)</label>
          <textarea class="w-full bg-zinc-900 border border-amber-500/30 rounded-lg p-2.5 text-zinc-300 min-h-[60px]" style="resize:none">Modern, hızlı ve Full-SEO uyumlu en iyi web çözümlerini sunuyoruz. 14 gün ücretsiz bültenimizi sakın kaçırmayın.</textarea>
        </div>
      </div>
    </div>`,

    parallaxhero: `<div class="parallaxhero relative height-[350px] rounded-2xl overflow-hidden border border-amber-500/30 flex items-center justify-center p-8">
      <div class="absolute inset-0 bg-gradient-to-br from-zinc-950 via-slate-950 to-zinc-950"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(245,158,11,0.18),transparent_50%),radial-gradient(circle_at_70%_70%,rgba(168,85,247,0.15),transparent_50%)] pointer-events-none"></div>
      <div class="relative z-10 text-center max-w-xl">
        <span class="inline-block px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] uppercase tracking-widest font-black rounded-full mb-4">✦ ULTRA MEGA PARALLAX</span>
        <h2 class="text-3xl sm:text-5xl font-black bg-gradient-to-r from-white via-amber-200 to-fuchsia-400 bg-clip-text text-transparent leading-none mb-4">Parallax Derinliği</h2>
        <p class="text-zinc-400 text-sm mb-6 leading-relaxed">Derinlik efektiyle harmanlanmış, ziyaretçilerinizi anında etkileyecek modern ve dinamik içerik.</p>
        <button class="px-6 py-3 bg-gradient-to-r from-amber-500 to-fuchsia-500 hover:opacity-95 text-white font-bold text-xs sm:text-xs rounded-full">Keşfete Başla →</button>
      </div>
    </div>`,

    glassmorphcard: `<div class="glassmorphcard p-6 bg-gradient-to-br from-white/5 to-white/0 border border-white/20 rounded-2xl backdrop-blur-md shadow-2xl flex flex-col justify-between">
      <div class="flex items-center gap-3 mb-4">
        <div class="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center font-bold text-lg">🪟</div>
        <div>
          <h5 class="font-extrabold text-sm text-white">Glassmorphism Bölmesi</h5>
          <div class="text-amber-500 text-[10px] uppercase font-bold tracking-wider">ULTRA MEGA</div>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-3 text-center">
        <div class="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-lg">
          <div class="text-2xl mb-1">🚀</div>
          <h6 class="text-sm font-bold text-white">Hızlı</h6>
        </div>
        <div class="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-lg">
          <div class="text-2xl mb-1">💎</div>
          <h6 class="text-sm font-bold text-white">Premium</h6>
        </div>
      </div>
    </div>`,

    typewritertext: `<div class="typewritertext p-8 bg-zinc-950/60 border border-amber-500/30 rounded-2xl text-center shadow-lg">
      <h5 class="text-xs text-zinc-500 uppercase tracking-widest font-bold tracking-wider">Biz size sunuyoruz</h5>
      <div class="min-h-[50px] flex items-center justify-center my-4">
        <h2 class="text-2xl sm:text-3xl font-black bg-gradient-to-r from-amber-500 to-fuchsia-500 bg-clip-text text-transparent border-r-2 border-amber-500 pr-1 select-none animate-pulse">
          WebBuilder Pro
        </h2>
      </div>
      <p class="text-zinc-600 text-xs">Yazı otomatik klavye efektiyle yazılmaktadır.</p>
    </div>`,

    cookieconsent: `<div class="cookieconsent border border-amber-500/30 rounded-2xl overflow-hidden shadow-lg">
      <div class="h-1 bg-gradient-to-r from-amber-500 to-fuchsia-500"></div>
      <div class="p-5 bg-zinc-950 text-white flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-start gap-3 flex-1 min-w-[200px]">
          <span class="text-2xl">🍪</span>
          <div>
            <h5 class="font-bold text-sm">Çerez Politikası (GDPR / KVKK)</h5>
            <p class="text-zinc-500 text-[10.5px] leading-relaxed">Çerezler sitemizi optimize etmek amacıyla kullanılır. Devam ederek kabul etmiş olursunuz.</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button class="px-3.5 py-1.5 bg-zinc-800 text-zinc-400 text-xs rounded hover:bg-zinc-700">Reddet</button>
          <button class="px-4 py-1.5 bg-gradient-to-r from-amber-500 to-fuchsia-500 text-zinc-950 font-extrabold text-xs rounded shadow shadow-amber-500/10">Kabul Et ✓</button>
        </div>
      </div>
    </div>`
  };

  return T[type] || `<div class="p-8 text-center text-zinc-400">Genel Bileşen Arka Şasisi</div>`;
};
