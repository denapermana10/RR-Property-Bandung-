import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { LeadFormModal } from "./LeadFormModal";
import {
  Phone,
  Home,
  Building2,
  MapPin,
  Compass,
  ArrowRight,
  ShieldCheck,
  Award,
  Zap,
  CheckCircle2,
  Star,
  Search,
  Filter,
  Instagram,
  Facebook,
  Youtube,
  Calendar,
  Layers,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Map,
  X,
  SlidersHorizontal,
  Send,
  Bot,
  User,
  MessageSquare
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LandingPageProps {
  onNavigateToAdmin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigateToAdmin }) => {
  const {
    properties,
    testimonials,
    articles,
    faqs,
    contactSettings,
    webSettings,
    incrementVisitorCount
  } = useApp();

  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [selectedPropertyForModal, setSelectedPropertyForModal] = useState("");
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  // Search and Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("Semua");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedPriceRange, setSelectedPriceRange] = useState("Semua");
  const [isAdvancedSearchOpen, setIsAdvancedSearchOpen] = useState(false);
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [minBedrooms, setMinBedrooms] = useState<string>("");
  const [minBathrooms, setMinBathrooms] = useState<string>("");
  const [minLuasTanah, setMinLuasTanah] = useState<string>("");
  const [maxLuasTanah, setMaxLuasTanah] = useState<string>("");
  const [minLuasBangunan, setMinLuasBangunan] = useState<string>("");
  const [maxLuasBangunan, setMaxLuasBangunan] = useState<string>("");
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);

  // Inline Lead Form State
  const { addLead } = useApp();
  const [inlineSuccess, setInlineSuccess] = useState(false);
  const [inlineForm, setInlineForm] = useState({
    nama: "",
    whatsapp: "",
    email: "",
    minatProperty: "",
    budget: "1 M - 2 Miliar",
    lokasi: "Bandung Utara",
    catatan: ""
  });

  // Chatbot State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ role: "user" | "assistant"; content: string }>>([
    {
      role: "assistant",
      content: "Halo! Saya **Rara**, asisten virtual AI *RR Property Bandung*. 🌸\n\nSaya siap membantu Anda merekomendasikan rumah, villa, ruko, tanah, atau apartemen terbaik di Bandung Raya sesuai budget dan minat Anda.\n\nBoleh tahu dengan siapa saya berbicara dan Anda sedang mencari properti di daerah mana?"
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [chatLeadCaptured, setChatLeadCaptured] = useState<{ nama?: string; whatsapp?: string; minat_property?: string } | null>(null);
  const [showChatBadge, setShowChatBadge] = useState(true);

  // Send chatbot message to server-side endpoint
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim() || isChatLoading) return;

    const userText = chatMessage.trim();
    setChatMessage("");
    setChatHistory((prev) => [...prev, { role: "user", content: userText }]);
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          history: chatHistory.slice(-10), // send last 10 messages to save context/tokens
          properties: properties
        })
      });

      const data = await response.json();

      if (data.reply) {
        setChatHistory((prev) => [...prev, { role: "assistant", content: data.reply }]);
        
        // Auto extract lead if captured by Gemini
        if (data.lead_info && data.lead_info.nama && data.lead_info.whatsapp) {
          const leadName = data.lead_info.nama;
          const leadWA = data.lead_info.whatsapp;
          const leadMinat = data.lead_info.minat_property || "Konsultasi AI Chat";

          if (!chatLeadCaptured || chatLeadCaptured.whatsapp !== leadWA) {
            setChatLeadCaptured({
              nama: leadName,
              whatsapp: leadWA,
              minat_property: leadMinat
            });

            // Register lead to global state so it displays in admin panel
            addLead({
              nama: leadName,
              whatsapp: leadWA,
              email: "",
              minatProperty: leadMinat,
              budget: "Minat Spesifik",
              lokasi: "AI Chat Assistant",
              catatan: `Lead terkumpul otomatis dari asisten virtual AI Rara.`
            });
          }
        }
      } else {
        throw new Error("No reply");
      }
    } catch (err) {
      console.error("Error sending message to AI assistant:", err);
      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Koneksi asisten sedang sibuk. Namun, Anda dapat chat langsung ke WhatsApp tim konsultan kami dengan tombol di pojok kanan bawah! 😊"
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Helper to render basic markdown
  const renderMarkdown = (text: string) => {
    return text.split("\n").map((line, idx) => {
      let formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
      formatted = formatted.replace(/\*(.*?)\*/g, '<em class="text-emerald-300 font-medium">$1</em>');
      
      const isBullet = line.trim().startsWith("-") || line.trim().startsWith("*");
      if (isBullet) {
        const cleanLine = line.trim().substring(1).trim();
        let bulletFormatted = cleanLine.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
        bulletFormatted = bulletFormatted.replace(/\*(.*?)\*/g, '<em class="text-emerald-300 font-medium">$1</em>');
        return (
          <li key={idx} className="list-disc ml-4 mt-1 text-slate-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: bulletFormatted }} />
        );
      }
      
      return (
        <p key={idx} className="min-h-[1em] leading-relaxed text-slate-300 mt-1" dangerouslySetInnerHTML={{ __html: formatted }} />
      );
    });
  };

  // Increment visitors once on mount
  useEffect(() => {
    incrementVisitorCount();
  }, []);

  const formatRupiah = (num: number) => {
    if (num === 0) return "Hubungi Agen";
    return "Rp " + num.toLocaleString("id-ID");
  };

  const handleOpenLeadModal = (propertyName = "") => {
    setSelectedPropertyForModal(propertyName);
    setIsLeadModalOpen(true);
  };

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlineForm.nama || !inlineForm.whatsapp) return;

    addLead({
      nama: inlineForm.nama,
      whatsapp: inlineForm.whatsapp,
      email: inlineForm.email,
      minatProperty: inlineForm.minatProperty || "Konsultasi Umum",
      budget: inlineForm.budget,
      lokasi: inlineForm.lokasi,
      catatan: inlineForm.catatan
    });

    setInlineSuccess(true);
    setTimeout(() => {
      // Open WhatsApp
      const msg = `Halo RR Property Bandung, saya berminat mencari properti.
Nama: ${inlineForm.nama}
WhatsApp: ${inlineForm.whatsapp}
Unit Minat: ${inlineForm.minatProperty || "Konsultasi Umum"}
Budget: ${inlineForm.budget}`;
      window.open(`https://wa.me/62${contactSettings.whatsapp.replace(/^0/, "")}?text=${encodeURIComponent(msg)}`, "_blank");

      // Reset
      setInlineForm({
        nama: "",
        whatsapp: "",
        email: "",
        minatProperty: "",
        budget: "1 M - 2 Miliar",
        lokasi: "Bandung Utara",
        catatan: ""
      });
      setInlineSuccess(false);
    }, 1500);
  };

  const toggleFaq = (id: string) => {
    setExpandedFaqId(expandedFaqId === id ? null : id);
  };

  // Get unique locations & categories for filtration list
  const uniqueLocations = ["Semua", ...Array.from(new Set(properties.map((p) => p.lokasi.split(",")[0].trim())))];
  const uniqueCategories = ["Semua", "Rumah / Villa", "Apartemen", "Tanah", "Ruko / Komersial"];

  // Filter listings
  const filteredProperties = properties.filter((p) => {
    const matchSearch = p.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        p.lokasi.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        p.deskripsi.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchLocation = selectedLocation === "Semua" || p.lokasi.toLowerCase().includes(selectedLocation.toLowerCase());
    const matchCategory = selectedCategory === "Semua" || p.kategori === selectedCategory;
    
    let matchPrice = true;
    if (selectedPriceRange === "under2b") {
      matchPrice = p.harga > 0 && p.harga < 2000000000;
    } else if (selectedPriceRange === "2b-4b") {
      matchPrice = p.harga >= 2000000000 && p.harga <= 4000000000;
    } else if (selectedPriceRange === "above4b") {
      matchPrice = p.harga > 4000000000;
    }

    if (minPrice && p.harga < Number(minPrice)) matchPrice = false;
    if (maxPrice && p.harga > Number(maxPrice)) matchPrice = false;

    // Bed/Bath checks
    if (minBedrooms && p.kamarTidur < Number(minBedrooms)) return false;
    if (minBathrooms && p.kamarMandi < Number(minBathrooms)) return false;

    // Land / Building checks
    if (minLuasTanah && p.luasTanah < Number(minLuasTanah)) return false;
    if (maxLuasTanah && p.luasTanah > Number(maxLuasTanah)) return false;
    if (minLuasBangunan && p.luasBangunan < Number(minLuasBangunan)) return false;
    if (maxLuasBangunan && p.luasBangunan > Number(maxLuasBangunan)) return false;

    // Facilities check (all selected facilities must be present in the property)
    if (selectedFacilities.length > 0) {
      const hasAllFacilities = selectedFacilities.every((fac) => 
        p.fasilitas && p.fasilitas.some((pf) => pf.toLowerCase().trim() === fac.toLowerCase().trim())
      );
      if (!hasAllFacilities) return false;
    }

    return matchSearch && matchLocation && matchCategory && matchPrice;
  });

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen font-sans selection:bg-emerald-500 selection:text-black">
      {/* Dynamic SEO Tag Insertion Simulation */}
      <span className="hidden" data-analytics-id={useApp().seoSettings.googleAnalytics} />

      {/* Floating Sticky Admin Switcher Bar */}
      <div className="bg-gradient-to-r from-emerald-950 to-slate-900 text-xs py-2 px-4 flex justify-between items-center border-b border-emerald-800/40 sticky top-0 z-50">
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono font-medium">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>PREVIEW MODE INI AKTIF</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-400">Pindah Halaman untuk Edit / CMS:</span>
          <button
            onClick={onNavigateToAdmin}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold font-sans px-3 py-1 rounded-full text-2xs transition-all active:scale-95 shadow-md shadow-emerald-950 cursor-pointer"
          >
            Masuk Admin CMS Panel
          </button>
        </div>
      </div>

      {/* Main Premium Navbar */}
      <header className="bg-slate-950/90 backdrop-blur-md border-b border-slate-900 sticky top-[33px] z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Brand Logo & Slogan */}
            <div className="flex flex-col">
              <a href="#" className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                <Building2 className="w-6 h-6 text-emerald-500" />
                <span>{webSettings.logoText}</span>
              </a>
              <span className="text-3xs sm:text-2xs font-mono text-emerald-500 tracking-widest uppercase font-semibold mt-0.5">
                {webSettings.slogan}
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 text-sm font-medium">
              <a href="#" className="text-white hover:text-emerald-400 transition-colors">Home</a>
              <a href="#listing" className="text-slate-400 hover:text-emerald-400 transition-colors">Listing</a>
              <a href="#tentang-kami" className="text-slate-400 hover:text-emerald-400 transition-colors">Tentang Kami</a>
              <a href="#layanan" className="text-slate-400 hover:text-emerald-400 transition-colors">Layanan</a>
              <a href="#testimoni" className="text-slate-400 hover:text-emerald-400 transition-colors">Testimoni</a>
              <a href="#kontak" className="text-slate-400 hover:text-emerald-400 transition-colors">Kontak</a>
            </nav>

            {/* Header WhatsApp CTA */}
            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/62${contactSettings.whatsapp.replace(/^0/, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs sm:text-sm px-4 py-2 sm:px-5 sm:py-2.5 rounded-full flex items-center gap-2 shadow-lg shadow-emerald-900/20 active:scale-95 transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">WhatsApp: {contactSettings.whatsapp}</span>
                <span className="sm:hidden">Chat</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        {/* Background Image with elegant darkness gradient overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={useApp().heroSettings.background}
            alt="Bandung Real Estate"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/95" />
          <div className="absolute inset-0 bg-radial-gradient from-emerald-500/5 via-transparent to-transparent opacity-60" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <span className="text-xs font-semibold tracking-widest text-emerald-500 uppercase font-mono px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-800/40 inline-block mb-4">
              ✨ {webSettings.slogan}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
              {useApp().heroSettings.judul}
            </h1>
            <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
              {useApp().heroSettings.subJudul}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={() => handleOpenLeadModal("Konsultasi Umum")}
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-base py-3.5 px-8 rounded-lg shadow-lg shadow-emerald-950/40 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                {useApp().heroSettings.buttonText}
              </button>
              <a
                href="#listing"
                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 font-semibold text-base py-3.5 px-8 rounded-lg transition-all text-center"
              >
                Lihat Listing Properti
              </a>
            </div>

            {/* High-end statistics banner in hero */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-xl bg-slate-900/60 border border-slate-900 backdrop-blur-md">
              <div className="text-center">
                <span className="block text-2xl sm:text-3xl font-bold text-white">100%</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">Aman & Legal</span>
              </div>
              <div className="text-center border-l border-slate-800">
                <span className="block text-2xl sm:text-3xl font-bold text-white">500+</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">Unit Terjual</span>
              </div>
              <div className="text-center border-l border-slate-800">
                <span className="block text-2xl sm:text-3xl font-bold text-white">10+</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">Tahun Pengalaman</span>
              </div>
              <div className="text-center border-l border-slate-800">
                <span className="block text-2xl sm:text-3xl font-bold text-white">Rp 0,-</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">Biaya Konsultasi</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section Layanan / Services */}
      <section id="layanan" className="py-20 bg-slate-950 border-t border-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-widest text-emerald-500 uppercase font-mono">
              OUR SPECIALIZED SERVICES
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              Layanan Profesional Kami
            </h2>
            <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {/* Jual beli rumah */}
            <div className="bg-slate-900 border border-slate-800 hover:border-emerald-500/30 p-6 rounded-xl text-center transition-all group hover:-translate-y-1">
              <div className="w-12 h-12 bg-slate-950 rounded-lg flex items-center justify-center text-emerald-400 border border-slate-800 group-hover:bg-emerald-600 group-hover:text-white mx-auto mb-4 transition-colors">
                <Home className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg text-white">Jual Beli Rumah</h3>
              <p className="text-xs text-slate-400 mt-2">
                Temukan pilihan rumah premium baru dan secondary legalitas 100% aman di Bandung.
              </p>
            </div>

            {/* Ruko & commercial */}
            <div className="bg-slate-900 border border-slate-800 hover:border-emerald-500/30 p-6 rounded-xl text-center transition-all group hover:-translate-y-1">
              <div className="w-12 h-12 bg-slate-950 rounded-lg flex items-center justify-center text-emerald-400 border border-slate-800 group-hover:bg-emerald-600 group-hover:text-white mx-auto mb-4 transition-colors">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg text-white">Ruko & Komersial</h3>
              <p className="text-xs text-slate-400 mt-2">
                Lahan usaha strategis, ruko komersial, dan gedung perkantoran di pusat bisnis Bandung.
              </p>
            </div>

            {/* Tanah / kavling */}
            <div className="bg-slate-900 border border-slate-800 hover:border-emerald-500/30 p-6 rounded-xl text-center transition-all group hover:-translate-y-1">
              <div className="w-12 h-12 bg-slate-950 rounded-lg flex items-center justify-center text-emerald-400 border border-slate-800 group-hover:bg-emerald-600 group-hover:text-white mx-auto mb-4 transition-colors">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg text-white">Tanah & Kavling</h3>
              <p className="text-xs text-slate-400 mt-2">
                Kavling tanah siap bangun dalam cluster eksklusif dengan sarana memadai.
              </p>
            </div>

            {/* Investasi properti */}
            <div className="bg-slate-900 border border-slate-800 hover:border-emerald-500/30 p-6 rounded-xl text-center transition-all group hover:-translate-y-1">
              <div className="w-12 h-12 bg-slate-950 rounded-lg flex items-center justify-center text-emerald-400 border border-slate-800 group-hover:bg-emerald-600 group-hover:text-white mx-auto mb-4 transition-colors">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg text-white">Investasi Properti</h3>
              <p className="text-xs text-slate-400 mt-2">
                Konsultasi instrumen investasi properti yield tinggi dan capital gain maksimal.
              </p>
            </div>

            {/* Konsultasi KPR */}
            <div className="bg-slate-900 border border-slate-800 hover:border-emerald-500/30 p-6 rounded-xl text-center transition-all group hover:-translate-y-1">
              <div className="w-12 h-12 bg-slate-950 rounded-lg flex items-center justify-center text-emerald-400 border border-slate-800 group-hover:bg-emerald-600 group-hover:text-white mx-auto mb-4 transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg text-white">Konsultasi KPR</h3>
              <p className="text-xs text-slate-400 mt-2">
                Pengurusan KPR kilat dibantu tim ahli sampai akad dengan bank mitra nasional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Featured Property with search & filter */}
      <section id="listing" className="py-20 bg-slate-900 border-t border-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-semibold tracking-widest text-emerald-500 uppercase font-mono">
                FEATURED LISTINGS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1">
                Koleksi Properti Bandung Raya
              </h2>
              <p className="text-sm text-slate-400 mt-2">
                Rumah impian, villa premium, ruko strategis di lokasi emas Bandung.
              </p>
            </div>

            {/* Admin add notice */}
            <div className="mt-4 md:mt-0">
              <span className="text-xs bg-emerald-950 text-emerald-400 px-3 py-1.5 rounded-lg border border-emerald-800/40 flex items-center gap-1.5 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Sinkron dengan database CMS
              </span>
            </div>
          </div>

          {/* Search and Filters Bar */}
          <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 mb-8 space-y-4 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search input */}
              <div className="relative">
                <Search className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari properti (misal: Villa, Dago)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 text-white transition-colors"
                />
              </div>

              {/* Location filter */}
              <div className="relative">
                <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value="Semua">Lokasi: Semua Wilayah</option>
                  {uniqueLocations.filter(Boolean).map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category filter */}
              <div className="relative">
                <Layers className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value="Semua">Kategori: Semua Jenis</option>
                  {uniqueCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                <select
                  value={selectedPriceRange}
                  onChange={(e) => setSelectedPriceRange(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value="Semua">Harga: Semua Range</option>
                  <option value="under2b">Di bawah Rp 2 Miliar</option>
                  <option value="2b-4b">Rp 2 Miliar - Rp 4 Miliar</option>
                  <option value="above4b">Di atas Rp 4 Miliar</option>
                </select>
              </div>
            </div>

            {/* Toggle Advanced Search */}
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setIsAdvancedSearchOpen(!isAdvancedSearchOpen)}
                className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                {isAdvancedSearchOpen ? "Sembunyikan Filter Lanjutan" : "Filter Pencarian Lanjutan (Kamar, Luas, Fasilitas, dll)"}
              </button>
            </div>

            {/* Advanced Search Panel */}
            <AnimatePresence>
              {isAdvancedSearchOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden border-t border-slate-800/60 pt-4 mt-2 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300"
                >
                  {/* Min & Max Price Fields */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-emerald-400 font-mono tracking-wider uppercase text-2xs">Rentang Harga Kustom (IDR)</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] text-slate-400 uppercase font-mono">Min Harga</label>
                        <input
                          type="number"
                          placeholder="Misal: 1000000000"
                          value={minPrice}
                          onChange={(e) => setMinPrice(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-white text-xs focus:outline-none focus:border-emerald-500 font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 uppercase font-mono">Max Harga</label>
                        <input
                          type="number"
                          placeholder="Misal: 5000000000"
                          value={maxPrice}
                          onChange={(e) => setMaxPrice(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-white text-xs focus:outline-none focus:border-emerald-500 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Bed & Bath Minimal Fields */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-emerald-400 font-mono tracking-wider uppercase text-2xs">Kapasitas Minimal</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] text-slate-400 uppercase font-mono">Min Kamar Tidur</label>
                        <select
                          value={minBedrooms}
                          onChange={(e) => setMinBedrooms(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-white text-xs focus:outline-none focus:border-emerald-500"
                        >
                          <option value="">Semua</option>
                          <option value="1">1+ Kamar</option>
                          <option value="2">2+ Kamar</option>
                          <option value="3">3+ Kamar</option>
                          <option value="4">4+ Kamar</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 uppercase font-mono">Min Kamar Mandi</label>
                        <select
                          value={minBathrooms}
                          onChange={(e) => setMinBathrooms(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-white text-xs focus:outline-none focus:border-emerald-500"
                        >
                          <option value="">Semua</option>
                          <option value="1">1+ Kamar Mandi</option>
                          <option value="2">2+ Kamar Mandi</option>
                          <option value="3">3+ Kamar Mandi</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Luas Tanah & Bangunan Min/Max Fields */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-emerald-400 font-mono tracking-wider uppercase text-2xs">Luas Area (m²)</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] text-slate-400 uppercase font-mono">Luas Tanah Min</label>
                        <input
                          type="number"
                          placeholder="Min m²"
                          value={minLuasTanah}
                          onChange={(e) => setMinLuasTanah(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-white text-xs focus:outline-none focus:border-emerald-500 font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 uppercase font-mono">Luas Bangunan Min</label>
                        <input
                          type="number"
                          placeholder="Min m²"
                          value={minLuasBangunan}
                          onChange={(e) => setMinLuasBangunan(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-white text-xs focus:outline-none focus:border-emerald-500 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Facilities check list */}
                  <div className="md:col-span-3 space-y-2 border-t border-slate-800/40 pt-4">
                    <h4 className="font-semibold text-emerald-400 font-mono tracking-wider uppercase text-2xs">Fasilitas Spesifik Unit</h4>
                    <div className="flex flex-wrap gap-2">
                      {Array.from(new Set(properties.flatMap(p => p.fasilitas || []))).filter(Boolean).map((fac) => {
                        const isSelected = selectedFacilities.includes(fac);
                        return (
                          <button
                            type="button"
                            key={fac}
                            onClick={() => {
                              setSelectedFacilities(prev =>
                                isSelected ? prev.filter(f => f !== fac) : [...prev, fac]
                              );
                            }}
                            className={`px-3 py-1 rounded-full border text-[10px] font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                              isSelected
                                ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-md shadow-emerald-500/10"
                                : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
                            }`}
                          >
                            {fac}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results counter */}
            <div className="flex justify-between items-center text-xs text-slate-400 border-t border-slate-850 pt-2">
              <span>Menampilkan {filteredProperties.length} properti unggulan</span>
              {(searchTerm || selectedLocation !== "Semua" || selectedCategory !== "Semua" || selectedPriceRange !== "Semua" || minPrice || maxPrice || minBedrooms || minBathrooms || minLuasTanah || maxLuasTanah || minLuasBangunan || maxLuasBangunan || selectedFacilities.length > 0) && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedLocation("Semua");
                    setSelectedCategory("Semua");
                    setSelectedPriceRange("Semua");
                    setMinPrice("");
                    setMaxPrice("");
                    setMinBedrooms("");
                    setMinBathrooms("");
                    setMinLuasTanah("");
                    setMaxLuasTanah("");
                    setMinLuasBangunan("");
                    setMaxLuasBangunan("");
                    setSelectedFacilities([]);
                  }}
                  className="text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Reset Filter
                </button>
              )}
            </div>
          </div>

          {/* Properties Grid */}
          {filteredProperties.length === 0 ? (
            <div className="text-center py-16 bg-slate-950 rounded-xl border border-slate-800">
              <Home className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-300">Properti Tidak Ditemukan</h3>
              <p className="text-sm text-slate-500 mt-1">Coba gunakan kata kunci pencarian atau filter wilayah lainnya.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((p) => {
                // Determine a nice badge style based on some criteria
                const isPromo = p.nama.toLowerCase().includes("townhouse") || p.harga > 4000000000;
                return (
                  <div
                    key={p.id}
                    className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800/80 hover:border-emerald-500/30 group transition-all flex flex-col hover:shadow-xl hover:shadow-black/60 hover:-translate-y-1"
                  >
                    {/* Thumbnail area */}
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={p.thumbnail}
                        alt={p.nama}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                        <span className="bg-slate-900/90 text-white font-mono text-2xs uppercase tracking-wider font-semibold px-2.5 py-1 rounded border border-slate-700/60 backdrop-blur-sm">
                          {p.kategori || "Properti"}
                        </span>
                        <span className="bg-emerald-600 text-white font-mono text-2xs uppercase tracking-wider font-semibold px-2.5 py-1 rounded">
                          Dijual
                        </span>
                      </div>
                      
                      {isPromo && (
                        <div className="absolute top-3 right-3">
                          <span className="bg-rose-600 text-white font-semibold text-3xs uppercase px-2 py-0.5 rounded tracking-wider animate-pulse">
                            UNIT PROMO
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Property Info */}
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-2">
                        <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{p.lokasi}</span>
                      </div>

                      <h3 className="text-xl font-bold text-white tracking-tight leading-snug group-hover:text-emerald-400 transition-colors">
                        {p.nama}
                      </h3>

                      <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed flex-1">
                        {p.deskripsi}
                      </p>

                      {/* Spesifikasi Row */}
                      <div className="grid grid-cols-4 gap-2 py-4 my-4 border-y border-slate-900 text-center bg-slate-900/20 rounded-lg">
                        <div>
                          <span className="block text-3xs text-slate-500 uppercase font-mono">Tanah</span>
                          <span className="text-xs font-semibold text-white">{p.luasTanah ? `${p.luasTanah}m²` : "-"}</span>
                        </div>
                        <div className="border-l border-slate-900">
                          <span className="block text-3xs text-slate-500 uppercase font-mono">Bgnan</span>
                          <span className="text-xs font-semibold text-white">{p.luasBangunan}m²</span>
                        </div>
                        <div className="border-l border-slate-900">
                          <span className="block text-3xs text-slate-500 uppercase font-mono">Kamar</span>
                          <span className="text-xs font-semibold text-white">{p.kamarTidur || "-"} KT</span>
                        </div>
                        <div className="border-l border-slate-900">
                          <span className="block text-3xs text-slate-500 uppercase font-mono">Mandi</span>
                          <span className="text-xs font-semibold text-white">{p.kamarMandi || "-"} KM</span>
                        </div>
                      </div>

                      {/* Footer price & CTA */}
                      <div className="flex justify-between items-center mt-auto">
                        <div>
                          <span className="block text-3xs text-slate-500 uppercase font-mono">Harga Spesial</span>
                          <span className="text-base font-bold text-emerald-400 font-mono tracking-tight">{formatRupiah(p.harga)}</span>
                        </div>

                        <button
                          onClick={() => handleOpenLeadModal(p.nama)}
                          className="bg-slate-900 hover:bg-emerald-600 text-slate-300 hover:text-white font-medium text-xs px-4 py-2.5 rounded-lg border border-slate-800 hover:border-emerald-500 transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                        >
                          Tanya Unit <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Keunggulan RR Property */}
      <section id="tentang-kami" className="py-20 bg-slate-950 border-t border-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Illustration */}
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 opacity-20 blur-lg" />
              <div className="relative rounded-xl overflow-hidden border border-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80"
                  alt="RR Property Agent"
                  className="w-full object-cover h-[450px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 border border-slate-800 p-6 rounded-xl backdrop-blur-md">
                  <span className="text-xs text-emerald-400 font-mono font-bold tracking-widest uppercase block">AGENT OF THE YEAR</span>
                  <p className="text-white font-bold text-lg mt-1">#1 Pilihan Warga Bandung Raya</p>
                  <p className="text-slate-400 text-xs mt-1">
                    Lebih dari 10 tahun memfasilitasi transaksi aman, transparan, dan terpercaya.
                  </p>
                </div>
              </div>
            </div>

            {/* Keunggulan lists */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-semibold tracking-widest text-emerald-500 uppercase font-mono">
                  WHY CHOOSE US
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1">
                  Keunggulan RR Property Bandung
                </h2>
                <div className="w-12 h-1 bg-emerald-500 mt-4 rounded-full" />
              </div>

              <p className="text-sm text-slate-400 leading-relaxed">
                Kami memahami bahwa membeli properti bukan hanya tentang membeli bangunan fisik, melainkan investasi masa depan dan kenyamanan keluarga. Oleh karena itu, kami memberikan jaminan servis terbaik.
              </p>

              <div className="space-y-4">
                {/* Advantage 1 */}
                <div className="flex gap-4">
                  <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-800/40 text-emerald-400 flex items-center justify-center font-bold">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Trusted Agent Bandung Raya</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Berpengalaman luas dan berlisensi resmi. Dipercaya oleh ratusan keluarga dan investor properti nasional.
                    </p>
                  </div>
                </div>

                {/* Advantage 2 */}
                <div className="flex gap-4">
                  <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-800/40 text-emerald-400 flex items-center justify-center font-bold">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Pilihan Lokasi Strategis</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Seluruh unit properti kami terletak di kawasan prima, bebas banjir, dekat gerbang tol, pusat belanja, dan kampus.
                    </p>
                  </div>
                </div>

                {/* Advantage 3 */}
                <div className="flex gap-4">
                  <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-800/40 text-emerald-400 flex items-center justify-center font-bold">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Harga Kompetitif & Promo Eksklusif</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Negosiasi transparan, cicilan fleksibel, penawaran harga developer perdana, serta promo bebas biaya administrasi.
                    </p>
                  </div>
                </div>

                {/* Advantage 4 */}
                <div className="flex gap-4">
                  <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-800/40 text-emerald-400 flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Proses Cepat & Legalitas Dijamin</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Pemeriksaan keaslian dokumen di BPN, koordinasi notaris kilat, dan pengawalan proses KPR bank sampai tuntas disetujui.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimoni Section */}
      <section id="testimoni" className="py-20 bg-slate-900 border-t border-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-widest text-emerald-500 uppercase font-mono">
              CLIENT TESTIMONIALS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              Apa Kata Klien Kami?
            </h2>
            <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
            <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto">
              Testimoni kepuasan murni dari pembeli rumah dan mitra bisnis kami di Bandung.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-slate-950 p-8 rounded-xl border border-slate-800 relative flex flex-col justify-between hover:border-emerald-500/20 hover:shadow-lg transition-all"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4 text-amber-400">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-slate-300 text-sm italic leading-relaxed mb-6">
                    "{t.isiTestimoni}"
                  </p>
                </div>

                {/* Profile Card */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-900">
                  <img
                    src={t.foto}
                    alt={t.nama}
                    className="w-10 h-10 rounded-full object-cover border border-slate-800"
                  />
                  <div>
                    <h4 className="font-semibold text-white text-sm">{t.nama}</h4>
                    <span className="text-3xs text-slate-500 uppercase font-mono">{t.profesi}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Custom Bandung Maps Section */}
      <section className="py-20 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest text-emerald-500 uppercase font-mono">
              MAP VIEW & REGIONAL COVERAGE
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              Cakupan Wilayah Properti Bandung
            </h2>
            <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Info panel */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Map className="w-5 h-5 text-emerald-500" /> Area Prioritas Kami
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Kami melayani seluruh transaksi jual-beli-sewa properti premium yang mencakup seluruh wilayah Bandung Raya:
              </p>

              <div className="space-y-2 font-mono text-xs text-slate-300">
                <div className="flex justify-between py-1.5 border-b border-slate-950">
                  <span className="text-white">📍 Bandung Utara (Dago, Setiabudi)</span>
                  <span className="text-emerald-400">Sejuk / Elit</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-950">
                  <span className="text-white">📍 Bandung Barat (Pasteur, Padalarang)</span>
                  <span className="text-emerald-400">Akses Tol / Padat</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-950">
                  <span className="text-white">📍 Bandung Selatan (Buah Batu, Kopo)</span>
                  <span className="text-emerald-400">Komersial</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-950">
                  <span className="text-white">📍 Bandung Timur (Antapani)</span>
                  <span className="text-emerald-400">Hunian Asri</span>
                </div>
              </div>

              <button
                onClick={() => handleOpenLeadModal("Survei Wilayah")}
                className="w-full bg-emerald-600/10 hover:bg-emerald-600 text-emerald-400 hover:text-white font-medium text-xs py-2.5 px-4 rounded-lg border border-emerald-500/30 hover:border-emerald-500 transition-all text-center cursor-pointer"
              >
                Minta Jadwal Survei Bersama Agen
              </button>
            </div>

            {/* Custom Designed High-End Map Visualizer */}
            <div className="lg:col-span-2 relative h-[380px] rounded-xl border border-slate-800 overflow-hidden bg-slate-900">
              {/* Abstract map lines representation */}
              <div className="absolute inset-0 opacity-15">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  <path d="M 50,50 Q 250,150 450,50 T 850,250" fill="none" stroke="emerald" strokeWidth="2" />
                  <path d="M 150,300 Q 350,100 550,250 T 950,50" fill="none" stroke="teal" strokeWidth="1.5" />
                  <circle cx="280" cy="120" r="120" fill="none" stroke="emerald" strokeWidth="0.5" strokeDasharray="5,5" />
                </svg>
              </div>

              {/* Dynamic Interactive Marker Coordinates */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xs font-mono text-slate-600 absolute bottom-3 right-3">COORD: 6.9175° S, 107.6191° E</span>

                {/* Marker Dago Pakar */}
                <div className="absolute top-[20%] left-[55%] group cursor-pointer">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping absolute" />
                  <div className="w-3 h-3 bg-emerald-500 rounded-full border border-white relative" />
                  <div className="absolute bottom-5 -left-16 bg-slate-950 text-white border border-slate-800 text-3xs px-2 py-1 rounded shadow-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                    <span className="font-bold block">Dago Pakar</span>
                    <span>The Hills Villa (Rp 4.2M)</span>
                  </div>
                </div>

                {/* Marker Setiabudi */}
                <div className="absolute top-[35%] left-[32%] group cursor-pointer">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping absolute" />
                  <div className="w-3 h-3 bg-emerald-500 rounded-full border border-white relative" />
                  <div className="absolute bottom-5 -left-16 bg-slate-950 text-white border border-slate-800 text-3xs px-2 py-1 rounded shadow-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                    <span className="font-bold block">Setiabudi Hills</span>
                    <span>Premium Residence (Rp 3.8M)</span>
                  </div>
                </div>

                {/* Marker Pasteur */}
                <div className="absolute top-[50%] left-[45%] group cursor-pointer">
                  <div className="w-3 h-3 bg-teal-500 rounded-full animate-ping absolute" />
                  <div className="w-3 h-3 bg-teal-500 rounded-full border border-white relative" />
                  <div className="absolute bottom-5 -left-16 bg-slate-950 text-white border border-slate-800 text-3xs px-2 py-1 rounded shadow-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                    <span className="font-bold block">Pasteur Area</span>
                    <span>Ruko & Townhouse</span>
                  </div>
                </div>

                {/* Marker Buah Batu */}
                <div className="absolute top-[72%] left-[68%] group cursor-pointer">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping absolute" />
                  <div className="w-3 h-3 bg-emerald-500 rounded-full border border-white relative" />
                  <div className="absolute bottom-5 -left-16 bg-slate-950 text-white border border-slate-800 text-3xs px-2 py-1 rounded shadow-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                    <span className="font-bold block">Buah Batu</span>
                    <span>Kavling Premium (Rp 2.1M)</span>
                  </div>
                </div>

                {/* Legend overlay */}
                <div className="absolute top-4 left-4 bg-slate-950/80 border border-slate-800 p-3 rounded text-3xs font-mono space-y-1 backdrop-blur-sm">
                  <div className="flex items-center gap-1.5 text-white">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                    <span>Hunian / Villa Eksklusif</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-white">
                    <span className="w-2 h-2 rounded-full bg-teal-500 inline-block" />
                    <span>Ruko Komersial & Apartemen</span>
                  </div>
                </div>
              </div>

              {/* Map Cover Overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 to-transparent h-12 p-2 flex justify-center items-end">
                <span className="text-3xs tracking-wider text-slate-400 font-bold uppercase font-mono">SIMULATOR INTEGRASI AREA BANDUNG RAYA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles / Blog Section */}
      <section className="py-20 bg-slate-900 border-t border-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-xs font-semibold tracking-widest text-emerald-500 uppercase font-mono">
                LATEST INSIGHTS & NEWS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1">
                Edukasi & Tips Properti
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.slice(0, 2).map((a) => (
              <div
                key={a.id}
                className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800/80 hover:border-emerald-500/20 transition-all flex flex-col sm:flex-row group"
              >
                {/* Image */}
                <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden relative">
                  <img
                    src={a.featuredImage}
                    alt={a.judul}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-emerald-950 text-emerald-400 border border-emerald-800/40 text-3xs uppercase font-mono px-2 py-0.5 rounded">
                    {a.kategori}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 sm:w-3/5 flex flex-col justify-between">
                  <div>
                    <span className="text-3xs font-mono text-slate-500 block mb-2">📅 {a.tanggal}</span>
                    <h3 className="font-bold text-white text-lg tracking-tight leading-snug group-hover:text-emerald-400 transition-colors">
                      {a.judul}
                    </h3>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                      {a.konten}
                    </p>
                  </div>

                  <button
                    onClick={() => handleOpenLeadModal("Tanya Artikel: " + a.judul)}
                    className="text-xs font-semibold text-emerald-400 group-hover:text-emerald-300 flex items-center gap-1 mt-4 transition-colors text-left"
                  >
                    Konsultasi Mengenai Topik Ini <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-950 border-t border-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest text-emerald-500 uppercase font-mono">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white mt-1">
              Pertanyaan yang Sering Diajukan
            </h2>
            <div className="w-12 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => {
              const isExpanded = expandedFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-5 text-left flex justify-between items-center text-white hover:text-emerald-400 transition-colors cursor-pointer"
                  >
                    <span className="font-semibold text-sm sm:text-base pr-4">{faq.pertanyaan}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 flex-shrink-0 text-emerald-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 flex-shrink-0 text-slate-400" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-400 border-t border-slate-950 leading-relaxed">
                      {faq.jawaban}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lead Generation Inline Form Banner */}
      <section className="py-20 bg-slate-900 border-t border-slate-950 relative overflow-hidden">
        {/* Vector decor */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="bg-slate-950 border border-slate-800 p-8 sm:p-12 rounded-2xl shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-semibold tracking-widest text-emerald-500 uppercase font-mono">
                  GET IN TOUCH WITH US
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2">
                  Butuh Properti Terbaik di Bandung Raya?
                </h2>
                <p className="text-sm text-slate-400 mt-4 leading-relaxed">
                  Konsultasikan gratis kebutuhan hunian Anda bersama tim kami. Beritahu kami tipe properti idaman Anda, lokasi yang diinginkan, serta budget Anda. Kami carikan opsi terbaik dalam waktu 24 jam!
                </p>

                <div className="mt-8 space-y-3 text-xs sm:text-sm text-slate-300">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Layanan Negosiasi Transparan Ke Owner</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Konsultasi & Simulasi KPR Gratis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Pilihan Unit Off-Market Eksklusif</span>
                  </div>
                </div>
              </div>

              {/* Lead Capture form */}
              <div className="bg-slate-900 p-6 sm:p-8 rounded-xl border border-slate-800">
                {inlineSuccess ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-400 mb-3">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-white">Terima Kasih!</h4>
                    <p className="text-xs text-slate-400 mt-1">Permintaan Anda berhasil dikirim. Kami akan langsung mengalihkan Anda ke WhatsApp...</p>
                  </div>
                ) : (
                  <form onSubmit={handleInlineSubmit} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Nama Lengkap Anda *"
                        required
                        value={inlineForm.nama}
                        onChange={(e) => setInlineForm({ ...inlineForm, nama: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder="Nomor WhatsApp (Aktif) *"
                        required
                        value={inlineForm.whatsapp}
                        onChange={(e) => setInlineForm({ ...inlineForm, whatsapp: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <select
                          value={inlineForm.minatProperty}
                          onChange={(e) => setInlineForm({ ...inlineForm, minatProperty: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        >
                          <option value="">Minat Properti</option>
                          <option value="Konsultasi Umum">Konsultasi Umum</option>
                          {properties.map((p) => (
                            <option key={p.id} value={p.nama}>{p.nama}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <select
                          value={inlineForm.budget}
                          onChange={(e) => setInlineForm({ ...inlineForm, budget: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        >
                          <option value="1 M - 2 Miliar">1 M - 2 Miliar</option>
                          <option value="2 M - 3 Miliar">2 M - 3 Miliar</option>
                          <option value="3 M - 5 Miliar">3 M - 5 Miliar</option>
                          <option value="Di atas 5 Miliar">Di atas 5 Miliar</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm py-2.5 rounded-lg active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Phone className="w-4 h-4" /> Hubungi Marketing Sekarang
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer id="kontak" className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Column 1 - Brand Info */}
            <div className="space-y-4">
              <a href="#" className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-500" />
                <span>{webSettings.logoText}</span>
              </a>
              <p className="text-xs text-slate-400 leading-relaxed">
                {webSettings.footerText}
              </p>
              <div className="flex gap-4 text-slate-500">
                <a href={contactSettings.instagram} target="_blank" className="hover:text-emerald-400 transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href={contactSettings.facebook} target="_blank" className="hover:text-emerald-400 transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href={contactSettings.youtube} target="_blank" className="hover:text-emerald-400 transition-colors">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Column 2 - Links */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider font-mono mb-4">Navigasi Cepat</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Home</a></li>
                <li><a href="#listing" className="hover:text-emerald-400 transition-colors">Featured Listings</a></li>
                <li><a href="#tentang-kami" className="hover:text-emerald-400 transition-colors">Tentang Kami</a></li>
                <li><a href="#layanan" className="hover:text-emerald-400 transition-colors">Layanan Properti</a></li>
                <li><a href="#testimoni" className="hover:text-emerald-400 transition-colors">Testimoni Klien</a></li>
              </ul>
            </div>

            {/* Column 3 - Contact Info */}
            <div className="space-y-3">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider font-mono mb-4">Kontak Agen</h4>
              <p className="text-xs leading-relaxed">
                <span className="block font-bold text-white mb-0.5">Alamat Kantor:</span>
                {contactSettings.alamatKantor}
              </p>
              <p className="text-xs">
                <span className="block font-bold text-white mb-0.5">WhatsApp Hotline:</span>
                <span className="text-emerald-400 font-mono font-semibold">{contactSettings.whatsapp}</span>
              </p>
              <p className="text-xs">
                <span className="block font-bold text-white mb-0.5">Email Support:</span>
                <span className="text-slate-300 font-mono">{contactSettings.email}</span>
              </p>
            </div>

            {/* Column 4 - Operational Hours */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider font-mono mb-4">Jam Operasional</h4>
              <p className="text-xs leading-relaxed">
                {contactSettings.jamOperasional}
              </p>
              <div className="mt-4 p-4 rounded-lg bg-slate-900 border border-slate-800 text-center text-3xs font-mono">
                <span className="block text-white font-bold">Butuh Bantuan Mendesak?</span>
                <span className="block text-slate-400 mt-1">Telepon kami secara langsung, online 24 jam untuk urusan darurat.</span>
              </div>
            </div>
          </div>

          {/* Copyright banner */}
          <div className="border-t border-slate-900 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center text-3xs font-mono text-slate-500 text-center gap-4">
            <p>{webSettings.copyright}</p>
            <div className="flex gap-4">
              <span>SEO Optimized</span>
              <span>•</span>
              <span>Facebook Meta Pixel Ready</span>
              <span>•</span>
              <span>Google Analytics</span>
            </div>
          </div>
        </div>
      </footer>

      {/* AI Chatbot Floating Trigger Button */}
      <div className="fixed bottom-6 right-24 z-50">
        <button
          onClick={() => {
            setIsChatOpen(!isChatOpen);
            setShowChatBadge(false);
          }}
          className="relative bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white p-4 rounded-full shadow-2xl shadow-emerald-950/50 hover:scale-110 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
          title="Tanya Rara (AI Asisten)"
        >
          <Bot className="w-6 h-6" />
          
          {showChatBadge && (
            <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-emerald-500 text-[9px] font-bold text-black items-center justify-center font-mono">1</span>
            </span>
          )}

          <span className="absolute right-14 bg-slate-950 text-white text-3xs font-bold font-mono px-3 py-1.5 rounded-lg border border-slate-800 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Asisten AI: Tanya Rara
          </span>
        </button>
      </div>

      {/* AI Chatbot Window Widget */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="fixed bottom-24 right-6 w-[360px] max-w-[calc(100vw-2rem)] h-[500px] bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col font-sans text-slate-200"
          >
            {/* Widget Header */}
            <div className="bg-gradient-to-r from-slate-900 to-emerald-950 border-b border-slate-800/80 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <Bot className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xs">Rara (AI Property Consultant)</h4>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] text-emerald-400 font-medium font-mono">Online • RR Property</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-800">
              {chatHistory.map((msg, index) => {
                const isAI = msg.role === "assistant";
                return (
                  <div key={index} className={`flex ${isAI ? "justify-start" : "justify-end"}`}>
                    <div className={`max-w-[85%] rounded-2xl p-3 text-xs ${
                      isAI
                        ? "bg-slate-900 text-slate-200 border border-slate-850 rounded-tl-none"
                        : "bg-emerald-600 text-white rounded-tr-none"
                    }`}>
                      {/* Message Sender Name */}
                      <div className="text-[9px] font-bold uppercase tracking-wider font-mono opacity-50 mb-1 flex items-center gap-1">
                        {isAI ? (
                          <>
                            <Bot className="w-3 h-3 text-emerald-400" />
                            <span>RARA (AI)</span>
                          </>
                        ) : (
                          <>
                            <User className="w-3 h-3 text-slate-300" />
                            <span>PENGUNJUNG</span>
                          </>
                        )}
                      </div>
                      
                      {/* Message Content */}
                      <div className="space-y-1.5 break-words">
                        {isAI ? renderMarkdown(msg.content) : <p className="leading-relaxed">{msg.content}</p>}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Chat Lead captured ticket card */}
              {chatLeadCaptured && (
                <div className="bg-emerald-950/40 border border-emerald-500/20 rounded-xl p-3 text-center space-y-2 animate-fadeIn">
                  <span className="text-[10px] bg-emerald-500 text-black px-2 py-0.5 rounded font-bold font-mono inline-block">✅ LEADS TERCATAT</span>
                  <p className="text-[11px] text-slate-300">
                    Halo <strong className="text-white font-semibold">{chatLeadCaptured.nama}</strong>! Data Anda telah terkirim secara instan ke CRM marketing kami.
                  </p>
                  <p className="text-[10px] text-emerald-400 font-mono">
                    Unit: {chatLeadCaptured.minat_property} <br />
                    WA: {chatLeadCaptured.whatsapp}
                  </p>
                  <a
                    href={`https://wa.me/62${chatLeadCaptured.whatsapp.replace(/^0/, "")}?text=Halo%20RR%20Property%20Bandung%2C%20saya%20${encodeURIComponent(chatLeadCaptured.nama || "")}%20tertarik%20dengan%20properti%20ini.%20Boleh%20minta%20brosur%20lengkapnya%3F`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 w-full block bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold py-1.5 rounded-lg transition-colors text-center cursor-pointer"
                  >
                    Buka WhatsApp Marketing
                  </a>
                </div>
              )}

              {/* Typing loader */}
              {isChatLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-900 border border-slate-850 rounded-2xl rounded-tl-none p-3 max-w-[80%] flex items-center gap-1">
                    <span className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
            </div>

            {/* Message Input Box */}
            <form onSubmit={handleSendChatMessage} className="p-3 border-t border-slate-850 bg-slate-900 flex gap-2">
              <input
                type="text"
                placeholder="Tulis pesan ke Rara..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                disabled={isChatLoading}
                className="flex-1 bg-slate-950 border border-slate-800 focus:border-emerald-500 text-white placeholder-slate-500 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!chatMessage.trim() || isChatLoading}
                className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white p-2 rounded-xl flex items-center justify-center transition-all cursor-pointer"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING WhatsApp Sticky Floating Button */}
      <a
        href={`https://wa.me/62${contactSettings.whatsapp.replace(/^0/, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-emerald-500 hover:bg-emerald-400 text-white p-4 rounded-full shadow-2xl shadow-emerald-950 hover:scale-110 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
        title="Chat WhatsApp Sekarang"
      >
        <Phone className="w-6 h-6 animate-pulse" />
        <span className="absolute right-14 bg-slate-950 text-white text-3xs font-bold font-mono px-3 py-1.5 rounded-lg border border-slate-800 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Hubungi RR Property Bandung (081324421411)
        </span>
      </a>

      {/* Render Lead Captured Modal */}
      <LeadFormModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        preselectedProperty={selectedPropertyForModal}
      />
    </div>
  );
};
