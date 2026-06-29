import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Property,
  Lead,
  LeadStatus,
  PropertyStatus,
  UserRole,
  AdminUser,
  FAQItem,
  Testimonial,
  Article,
  Banner
} from "../types";
import {
  LayoutDashboard,
  Home,
  Users,
  Image,
  Sparkles,
  Settings,
  ShieldAlert,
  Database,
  FileSpreadsheet,
  LogOut,
  Plus,
  Edit2,
  Trash2,
  Check,
  Search,
  SlidersHorizontal,
  Mail,
  Lock,
  MessageSquare,
  FileText,
  HelpCircle,
  Phone,
  Monitor,
  Share2,
  Printer,
  Download,
  Upload,
  UserCheck,
  AlertCircle,
  Eye
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AdminPanelProps {
  onNavigateToHome: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onNavigateToHome }) => {
  const {
    currentUser,
    login,
    logout,
    properties,
    addProperty,
    updateProperty,
    deleteProperty,
    leads,
    addLead,
    updateLead,
    deleteLead,
    banners,
    addBanner,
    updateBanner,
    deleteBanner,
    heroSettings,
    updateHeroSettings,
    testimonials,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
    articles,
    addArticle,
    updateArticle,
    deleteArticle,
    faqs,
    addFaq,
    updateFaq,
    deleteFaq,
    contactSettings,
    updateContactSettings,
    seoSettings,
    updateSeoSettings,
    webSettings,
    updateWebSettings,
    users,
    addUser,
    updateUser,
    deleteUser,
    backups,
    triggerBackup,
    restoreDatabase,
    downloadDatabase,
    deleteBackup,
    activityLogs,
    visitorCount
  } = useApp();

  // Authentication States
  const [emailInput, setEmailInput] = useState("denapermana151690@gmail.com");
  const [passwordInput, setPasswordInput] = useState("admin123");
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.SUPER_ADMIN);
  const [loginError, setLoginError] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
  const [forgotPasswordSent, setForgotPasswordSent] = useState(false);

  // Active Menu State
  const [activeTab, setActiveTab] = useState("dashboard");

  // Filter and Search States
  const [searchPropertyTerm, setSearchPropertyTerm] = useState("");
  const [filterPropertyStatus, setFilterPropertyStatus] = useState("Semua");
  const [filterPropertyCategory, setFilterPropertyCategory] = useState("Semua");

  const [searchLeadTerm, setSearchLeadTerm] = useState("");
  const [filterLeadStatus, setFilterLeadStatus] = useState("Semua");

  // CRUD Dialog Modals
  const [editingPropertyId, setEditingPropertyId] = useState<string | null>(null);
  const [showPropertyModal, setShowPropertyModal] = useState(false);
  const [propertyToDelete, setPropertyToDelete] = useState<Property | null>(null);
  const [leadToDelete, setLeadToDelete] = useState<Lead | null>(null);
  const [userToDelete, setUserToDelete] = useState<AdminUser | null>(null);
  const [propertyForm, setPropertyForm] = useState<Omit<Property, "id" | "slug">>({
    nama: "",
    harga: 2000000000,
    lokasi: "Pasteur, Bandung",
    luasTanah: 150,
    luasBangunan: 120,
    kamarTidur: 3,
    kamarMandi: 2,
    carport: 1,
    sertifikat: "SHM",
    deskripsi: "",
    googleMaps: "",
    fasilitas: ["Security 24 Jam", "CCTV", "Taman"],
    thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
    ],
    video: "",
    metaTitle: "",
    metaDescription: "",
    developer: "RR Dev",
    kategori: "Rumah / Villa"
  });

  const [editingLeadId, setEditingLeadId] = useState<string | null>(null);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [leadForm, setLeadForm] = useState<Omit<Lead, "id" | "tanggal">>({
    nama: "",
    whatsapp: "",
    email: "",
    minatProperty: "Umum",
    budget: "1 M - 2 Miliar",
    lokasi: "Bandung",
    sumberLeads: "Website",
    catatan: "",
    marketingPic: "Siska Amelia",
    status: LeadStatus.NEW
  });

  const [showFaqModal, setShowFaqModal] = useState(false);
  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);
  const [faqForm, setFaqForm] = useState<Omit<FAQItem, "id">>({
    pertanyaan: "",
    jawaban: ""
  });

  const [showTestimonialModal, setShowTestimonialModal] = useState(false);
  const [editingTestimonialId, setEditingTestimonialId] = useState<string | null>(null);
  const [testimonialForm, setTestimonialForm] = useState<Omit<Testimonial, "id">>({
    nama: "",
    profesi: "",
    isiTestimoni: "",
    rating: 5,
    foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80"
  });

  const [showArticleModal, setShowArticleModal] = useState(false);
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [articleForm, setArticleForm] = useState<Omit<Article, "id" | "slug" | "tanggal">>({
    judul: "",
    konten: "",
    kategori: "Tips Properti",
    tags: ["KPR", "Rumah"],
    featuredImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
    status: "Publish",
    metaTitle: "",
    metaDescription: ""
  });

  const [showUserModal, setShowUserModal] = useState(false);
  const [userForm, setUserForm] = useState<Omit<AdminUser, "id" | "tanggalDibuat">>({
    nama: "",
    email: "",
    role: UserRole.ADMIN_MARKETING,
    aktif: true
  });

  // Settings State Managers
  const [contactForm, setContactForm] = useState(contactSettings);
  const [seoForm, setSeoForm] = useState(seoSettings);
  const [webForm, setWebForm] = useState(webSettings);
  const [heroForm, setHeroForm] = useState(heroSettings);

  // Drag & Drop Simulation State
  const [dragActive, setDragActive] = useState(false);
  const [compressedImageMsg, setCompressedImageMsg] = useState("");

  // Notification Banner
  const [notification, setNotification] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const triggerNotification = (msg: string, type: "success" | "error" = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Simulated Database Restore file input helper
  const handleDatabaseUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const payload = event.target?.result as string;
      const ok = restoreDatabase(payload);
      if (ok) {
        triggerNotification("Database Berhasil Direstore!");
      } else {
        triggerNotification("Gagal me-restore database. Format file tidak valid.", "error");
      }
    };
    reader.readAsText(file);
  };

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !passwordInput) {
      setLoginError("Email dan password wajib diisi");
      return;
    }
    const success = login(emailInput, selectedRole);
    if (success) {
      setLoginError("");
      triggerNotification(`Selamat datang kembali, ${selectedRole}!`);
    } else {
      setLoginError("Email tidak terdaftar atau dinonaktifkan dalam database");
    }
  };

  // Drag and Drop simulated upload handler
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setCompressedImageMsg(`📷 '${file.name}' Berhasil Diunggah! Di-kompres otomatis (92KB - WebP optimized).`);
      // Simulating setting a beautiful Unsplash property image randomly
      const mockImages = [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80"
      ];
      const randomImg = mockImages[Math.floor(Math.random() * mockImages.length)];
      setPropertyForm((prev) => ({ ...prev, thumbnail: randomImg }));
      triggerNotification("Gambar terkompresi otomatis dengan rasio 80%!");
    }
  };

  // Form Property Save
  const handleSaveProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!propertyForm.nama) {
      triggerNotification("Nama properti wajib diisi!", "error");
      return;
    }

    if (editingPropertyId) {
      updateProperty(editingPropertyId, propertyForm);
      triggerNotification("Sukses mengupdate properti!");
    } else {
      addProperty(propertyForm);
      triggerNotification("Sukses menambahkan properti baru!");
    }

    setShowPropertyModal(false);
    setEditingPropertyId(null);
    setPropertyForm({
      nama: "",
      harga: 2000000000,
      lokasi: "Pasteur, Bandung",
      luasTanah: 150,
      luasBangunan: 120,
      kamarTidur: 3,
      kamarMandi: 2,
      carport: 1,
      sertifikat: "SHM",
      deskripsi: "",
      googleMaps: "",
      fasilitas: ["Security 24 Jam", "CCTV", "Taman"],
      thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      gallery: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"],
      video: "",
      metaTitle: "",
      metaDescription: "",
      developer: "RR Dev",
      kategori: "Rumah / Villa"
    });
    setCompressedImageMsg("");
  };

  // Form Leads Save
  const handleSaveLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.nama || !leadForm.whatsapp) {
      triggerNotification("Nama dan WhatsApp wajib diisi!", "error");
      return;
    }

    if (editingLeadId) {
      updateLead(editingLeadId, leadForm);
      triggerNotification("Sukses mengupdate Leads!");
    } else {
      // Simulating manually inputting a lead from Admin desk
      addLead({
        nama: leadForm.nama,
        whatsapp: leadForm.whatsapp,
        email: leadForm.email,
        minatProperty: leadForm.minatProperty,
        budget: leadForm.budget,
        lokasi: leadForm.lokasi,
        catatan: leadForm.catatan
      });
      triggerNotification("Sukses mencatat Leads baru!");
    }

    setShowLeadModal(false);
    setEditingLeadId(null);
  };

  // Form FAQ Save
  const handleSaveFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqForm.pertanyaan || !faqForm.jawaban) return;
    if (editingFaqId) {
      updateFaq(editingFaqId, faqForm);
      triggerNotification("FAQ berhasil diperbarui!");
    } else {
      addFaq(faqForm);
      triggerNotification("FAQ baru berhasil ditambahkan!");
    }
    setShowFaqModal(false);
    setEditingFaqId(null);
    setFaqForm({ pertanyaan: "", jawaban: "" });
  };

  // Form Testimonial Save
  const handleSaveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testimonialForm.nama || !testimonialForm.isiTestimoni) return;
    if (editingTestimonialId) {
      updateTestimonial(editingTestimonialId, testimonialForm);
      triggerNotification("Testimoni diperbarui!");
    } else {
      addTestimonial(testimonialForm);
      triggerNotification("Testimoni baru ditambahkan!");
    }
    setShowTestimonialModal(false);
    setEditingTestimonialId(null);
  };

  // Form Article Save
  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!articleForm.judul || !articleForm.konten) return;
    if (editingArticleId) {
      updateArticle(editingArticleId, articleForm);
      triggerNotification("Artikel diperbarui!");
    } else {
      addArticle(articleForm);
      triggerNotification("Artikel baru diterbitkan!");
    }
    setShowArticleModal(false);
    setEditingArticleId(null);
  };

  // Form User Save
  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userForm.nama || !userForm.email) return;
    addUser(userForm);
    triggerNotification("Sukses menambah Pengguna Admin!");
    setShowUserModal(false);
    setUserForm({
      nama: "",
      email: "",
      role: UserRole.ADMIN_MARKETING,
      aktif: true
    });
  };

  // Simulated CSV/Excel Downloader for Leads
  const handleExportLeadsCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "ID,Nama,WhatsApp,Email,Minat Property,Budget,Lokasi,Sumber,PIC,Tanggal,Status\r\n";
    leads.forEach((l) => {
      csvContent += `${l.id},"${l.nama}",${l.whatsapp},${l.email},"${l.minatProperty}","${l.budget}","${l.lokasi}",${l.sumberLeads},"${l.marketingPic}",${l.tanggal},"${l.status}"\r\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `RR_Property_Leads_Laporan_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerNotification("Laporan CSV berhasil diunduh!");
  };

  // Simulated PDF Print View for Leads
  const handlePrintLeads = () => {
    window.print();
  };

  // Simulated auto-backup scheduler
  const handleAutoBackupToggle = () => {
    triggerBackup("Otomatis");
    triggerNotification("Pencadangan terjadwal diatur!");
  };

  // Filtering calculations
  const filteredProperties = properties.filter((p) => {
    const matchSearch = p.nama.toLowerCase().includes(searchPropertyTerm.toLowerCase()) ||
                        p.lokasi.toLowerCase().includes(searchPropertyTerm.toLowerCase());
    const matchCategory = filterPropertyCategory === "Semua" || p.kategori === filterPropertyCategory;
    return matchSearch && matchCategory;
  });

  const filteredLeads = leads.filter((l) => {
    const matchSearch = l.nama.toLowerCase().includes(searchLeadTerm.toLowerCase()) ||
                        l.whatsapp.includes(searchLeadTerm);
    const matchStatus = filterLeadStatus === "Semua" || l.status === filterLeadStatus;
    return matchSearch && matchStatus;
  });

  // Role permissions checking
  const isSuperAdmin = currentUser?.role === UserRole.SUPER_ADMIN;
  const isEditor = currentUser?.role === UserRole.EDITOR;
  const isMarketing = currentUser?.role === UserRole.ADMIN_MARKETING;

  // Render Login page if not authenticated
  if (!currentUser) {
    return (
      <div className="bg-slate-50 min-h-screen font-sans text-slate-900 flex items-center justify-center p-4">
        {/* Switch back floating tag */}
        <button
          onClick={onNavigateToHome}
          className="fixed top-6 left-6 flex items-center gap-2 text-xs font-mono font-bold bg-white text-emerald-600 px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer shadow"
        >
          ← Kembali ke Website Landing
        </button>

        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 shadow-xl relative overflow-hidden">
          {/* Accent decoration */}
          <div className="h-2 w-full bg-emerald-600 absolute top-0 left-0" />

          <div className="text-center mb-8">
            <span className="text-3xs font-mono font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2.5 py-1 rounded">
              ADMIN CMS AREA
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 mt-2">
              RR Property Bandung
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Silakan login untuk mengelola properti, leads, dan konten.
            </p>
          </div>

          {showForgotPassword ? (
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-slate-900">Lupa Password Admin</h3>
              <p className="text-xs text-slate-500">Masukkan email terdaftar Anda untuk menerima link reset instruksi.</p>
              {forgotPasswordSent ? (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded">
                  Instruksi pemulihan telah dikirim ke <span className="font-semibold">{forgotPasswordEmail}</span>! Silakan cek folder spam.
                </div>
              ) : (
                <input
                  type="email"
                  value={forgotPasswordEmail}
                  onChange={(e) => setForgotPasswordEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-600"
                />
              )}
              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => setShowForgotPassword(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:underline"
                >
                  Kembali ke Login
                </button>
                {!forgotPasswordSent && (
                  <button
                    onClick={() => setForgotPasswordSent(true)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-4 py-1.5 rounded text-xs"
                  >
                    Kirim Instruksi
                  </button>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              {loginError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" />
                  <span>{loginError}</span>
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Kantor *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Contoh: denapermana151690@gmail.com"
                    className="w-full border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-600 rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Sandi Rahasia *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="w-full border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-600 rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Roles switcher (for quick assessment demonstration) */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pilih Role Penguji (Session Demo) *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[UserRole.SUPER_ADMIN, UserRole.ADMIN_MARKETING, UserRole.EDITOR].map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      className={`py-1.5 px-1 rounded-lg border text-3xs font-semibold uppercase font-mono tracking-tighter text-center transition-all ${
                        selectedRole === role
                          ? "bg-slate-900 text-white border-slate-900"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-right">
                <button
                  type="button"
                  onClick={() => {
                    setForgotPasswordEmail(emailInput);
                    setShowForgotPassword(true);
                  }}
                  className="text-xs text-emerald-600 hover:underline hover:text-emerald-500 font-medium"
                >
                  Lupa password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2.5 rounded-lg transition-all shadow-md active:scale-[0.98] cursor-pointer"
              >
                Masuk ke Dashboard Sistem
              </button>

              {/* Quick Credentials Seeding */}
              <div className="mt-6 p-4 rounded-lg bg-slate-50 border border-slate-100 text-3xs font-mono text-slate-500 space-y-1.5">
                <span className="block font-bold text-slate-700 uppercase">Akses Demo Akun Tersedia:</span>
                <div>• Super Admin: <span className="font-semibold text-slate-700">denapermana151690@gmail.com</span></div>
                <div>• Admin Marketing: <span className="font-semibold text-slate-700">siska.amelia@rrproperty.com</span></div>
                <div>• Editor: <span className="font-semibold text-slate-700">rizky.editor@gmail.com</span></div>
                <div className="pt-1 text-slate-400 italic text-2xs">Sandi semua akun bebas/beberapa karakter (misal: admin123).</div>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  // If logged in, render complete Dashboard layout
  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans flex flex-col md:flex-row relative">
      {/* Top Notification Banner */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 16 }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl shadow-lg border text-xs font-semibold flex items-center gap-2 min-w-[300px] justify-center ${
              notification.type === "success"
                ? "bg-emerald-600 text-white border-emerald-500"
                : "bg-rose-600 text-white border-rose-500"
            }`}
          >
            <Check className="w-4 h-4" />
            <span>{notification.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 md:h-screen sticky top-0 z-30">
        {/* Brand Title Area */}
        <div className="p-6 border-b border-slate-800 bg-slate-950 flex flex-col">
          <div className="flex justify-between items-center">
            <span className="text-base font-bold text-white tracking-tight flex items-center gap-1.5">
              <Sparkles className="w-5 h-5 text-emerald-500 animate-spin-slow" /> RR Admin CMS
            </span>
            <span className="text-3xs font-mono bg-emerald-950 border border-emerald-800/40 px-2 py-0.5 rounded text-emerald-400">
              V1.4
            </span>
          </div>
          <span className="text-4xs font-mono text-slate-500 tracking-widest uppercase mt-0.5">
            Admin Suite Panel
          </span>
        </div>

        {/* Current Admin Session User Card */}
        <div className="p-4 border-b border-slate-800 bg-slate-900/60 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs uppercase shadow">
            {currentUser.nama.substring(0, 2)}
          </div>
          <div className="overflow-hidden">
            <h4 className="text-xs font-bold text-white truncate">{currentUser.nama}</h4>
            <span className="text-4xs font-mono text-emerald-400 block uppercase font-bold tracking-wider">{currentUser.role}</span>
          </div>
        </div>

        {/* Navigation Items (Scrollable) */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1.5 text-xs">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer text-left ${
              activeTab === "dashboard" ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <LayoutDashboard className="w-4 h-4" /> Dashboard
          </button>

          <button
            onClick={() => setActiveTab("property")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer text-left ${
              activeTab === "property" ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Home className="w-4 h-4" /> Kelola Property
          </button>

          <button
            onClick={() => setActiveTab("leads")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer text-left ${
              activeTab === "leads" ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Users className="w-4 h-4" /> Kelola Leads
          </button>

          <button
            onClick={() => setActiveTab("banners")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer text-left ${
              activeTab === "banners" ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Image className="w-4 h-4" /> Kelola Banner
          </button>

          <button
            onClick={() => setActiveTab("hero")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer text-left ${
              activeTab === "hero" ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Monitor className="w-4 h-4" /> Hero Website
          </button>

          <button
            onClick={() => setActiveTab("testimonials")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer text-left ${
              activeTab === "testimonials" ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <MessageSquare className="w-4 h-4" /> Kelola Testimoni
          </button>

          <button
            onClick={() => setActiveTab("articles")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer text-left ${
              activeTab === "articles" ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <FileText className="w-4 h-4" /> Kelola Artikel
          </button>

          <button
            onClick={() => setActiveTab("faqs")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer text-left ${
              activeTab === "faqs" ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <HelpCircle className="w-4 h-4" /> FAQ
          </button>

          <button
            onClick={() => setActiveTab("contacts")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer text-left ${
              activeTab === "contacts" ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Phone className="w-4 h-4" /> Kontak & Sosmed
          </button>

          <button
            onClick={() => setActiveTab("seo")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer text-left ${
              activeTab === "seo" ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Share2 className="w-4 h-4" /> Setelan SEO
          </button>

          <button
            onClick={() => setActiveTab("website")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer text-left ${
              activeTab === "website" ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Settings className="w-4 h-4" /> Desain & Brand
          </button>

          <button
            onClick={() => setActiveTab("users")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer text-left ${
              activeTab === "users" ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <UserCheck className="w-4 h-4" /> User Management
          </button>

          <button
            onClick={() => setActiveTab("backup")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer text-left ${
              activeTab === "backup" ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Database className="w-4 h-4" /> Backup Database
          </button>
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 space-y-2 text-2xs font-sans">
          <button
            onClick={onNavigateToHome}
            className="w-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white py-1.5 rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" /> Buka Front Website
          </button>

          <button
            onClick={logout}
            className="w-full bg-rose-950/40 text-rose-400 hover:text-rose-300 hover:bg-rose-900/40 py-1.5 rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-rose-900/40"
          >
            <LogOut className="w-3.5 h-3.5" /> Keluar (Logout)
          </button>
        </div>
      </aside>

      {/* Main CMS Container */}
      <main className="flex-1 flex flex-col p-4 sm:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
        {/* Header Breadcrumbs bar */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-slate-200 pb-4 mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 capitalize">
              {activeTab === "dashboard" ? "Dashboard Ringkasan" : `Kelola ${activeTab}`}
            </h1>
            <p className="text-xs text-slate-500">
              Selamat datang kembali, <span className="font-semibold text-slate-800">{currentUser.nama}</span>. Sistem berjalan dengan aman & di-enkripsi.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full font-semibold border border-emerald-200 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Role: {currentUser.role}
            </span>
          </div>
        </div>

        {/* 1. DASHBOARD RINGKASAN */}
        {activeTab === "dashboard" && (
          <div className="space-y-8 animate-fadeIn">
            {/* KPI statistics cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Card Total Property */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <span className="text-slate-500 text-3xs font-semibold uppercase tracking-wider font-mono block">TOTAL PROPERTI</span>
                <span className="text-2xl font-bold text-slate-900 mt-1 block">{properties.length} Unit</span>
                <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-slate-100 text-4xs font-mono text-slate-500">
                  <span>Available: {properties.length - 1}</span>
                  <span>Sold Out: 1</span>
                </div>
              </div>

              {/* Card Total Leads */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <span className="text-slate-500 text-3xs font-semibold uppercase tracking-wider font-mono block">TOTAL LEADS MASUK</span>
                <span className="text-2xl font-bold text-slate-900 mt-1 block">{leads.length} Leads</span>
                <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-slate-100 text-4xs font-mono text-slate-500">
                  <span className="text-emerald-600 font-bold">New: {leads.filter(l => l.status === LeadStatus.NEW).length}</span>
                  <span>Closing: {leads.filter(l => l.status === LeadStatus.CLOSING).length}</span>
                </div>
              </div>

              {/* Card Total Visitors */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <span className="text-slate-500 text-3xs font-semibold uppercase tracking-wider font-mono block">PENGUNJUNG UNIK</span>
                <span className="text-2xl font-bold text-slate-900 mt-1 block">{visitorCount} Views</span>
                <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-slate-100 text-4xs font-mono text-slate-500">
                  <span>Realtime Online: 12</span>
                  <span className="text-emerald-600 font-bold">+18% m-o-m</span>
                </div>
              </div>

              {/* Card Total Articles */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <span className="text-slate-500 text-3xs font-semibold uppercase tracking-wider font-mono block">ARTIKEL & FAQ</span>
                <span className="text-2xl font-bold text-slate-900 mt-1 block">{articles.length + faqs.length} Konten</span>
                <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-slate-100 text-4xs font-mono text-slate-500">
                  <span>Articles: {articles.length}</span>
                  <span>FAQs: {faqs.length}</span>
                </div>
              </div>
            </div>

            {/* Custom Responsive SVG Charts (No heavy charts libraries, 100% compatible & pixel-perfect) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Grafik Leads Bulanan */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">Grafik Leads Bulanan</h3>
                    <p className="text-4xs text-slate-500">Performa konversi leads 6 bulan terakhir</p>
                  </div>
                  <span className="text-4xs bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded font-mono">2026</span>
                </div>

                {/* SVG Graph rendering */}
                <div className="h-56 w-full mt-4 flex items-end">
                  <svg className="w-full h-full" viewBox="0 0 400 180">
                    <line x1="30" y1="20" x2="30" y2="150" stroke="#cbd5e1" strokeWidth="1" />
                    <line x1="30" y1="150" x2="380" y2="150" stroke="#cbd5e1" strokeWidth="1" />
                    
                    {/* Grid Lines */}
                    <line x1="30" y1="50" x2="380" y2="50" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="30" y1="100" x2="380" y2="100" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3,3" />

                    {/* Data Points and Lines */}
                    {/* Jan: 15, Feb: 28, Mar: 35, Apr: 42, Mei: 50, Jun: 65 */}
                    <path
                      d="M 50,130 Q 110,105 170,95 T 290,70 T 350,45"
                      fill="none"
                      stroke="#059669"
                      strokeWidth="3"
                    />

                    {/* Data Circles */}
                    <circle cx="50" cy="130" r="5" fill="#059669" />
                    <circle cx="110" cy="110" r="5" fill="#0c9062" />
                    <circle cx="170" cy="95" r="5" fill="#059669" />
                    <circle cx="230" cy="80" r="5" fill="#059669" />
                    <circle cx="290" cy="70" r="5" fill="#059669" />
                    <circle cx="350" cy="45" r="5" fill="#059669" />

                    {/* X-axis labels */}
                    <text x="45" y="165" fill="#64748b" fontSize="9" fontFamily="monospace">Jan</text>
                    <text x="105" y="165" fill="#64748b" fontSize="9" fontFamily="monospace">Feb</text>
                    <text x="165" y="165" fill="#64748b" fontSize="9" fontFamily="monospace">Mar</text>
                    <text x="225" y="165" fill="#64748b" fontSize="9" fontFamily="monospace">Apr</text>
                    <text x="285" y="165" fill="#64748b" fontSize="9" fontFamily="monospace">Mei</text>
                    <text x="345" y="165" fill="#64748b" fontSize="9" fontFamily="monospace">Jun</text>

                    {/* Y-axis values */}
                    <text x="10" y="53" fill="#94a3b8" fontSize="8" fontFamily="monospace">50</text>
                    <text x="10" y="103" fill="#94a3b8" fontSize="8" fontFamily="monospace">25</text>
                    <text x="15" y="153" fill="#94a3b8" fontSize="8" fontFamily="monospace">0</text>
                  </svg>
                </div>
              </div>

              {/* Grafik Pengunjung */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">Grafik Pengunjung Website</h3>
                    <p className="text-4xs text-slate-500">Jumlah tayangan halaman unik mingguan</p>
                  </div>
                  <span className="text-4xs bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded font-mono">Mingguan</span>
                </div>

                {/* SVG Bar Chart rendering */}
                <div className="h-56 w-full mt-4 flex items-end">
                  <svg className="w-full h-full" viewBox="0 0 400 180">
                    <line x1="30" y1="20" x2="30" y2="150" stroke="#cbd5e1" strokeWidth="1" />
                    <line x1="30" y1="150" x2="380" y2="150" stroke="#cbd5e1" strokeWidth="1" />

                    {/* Columns representing weeks */}
                    {/* Week 1: 100px, Week 2: 120px, Week 3: 80px, Week 4: 140px */}
                    <rect x="60" y="70" width="24" height="80" rx="3" fill="#1e293b" />
                    <rect x="130" y="50" width="24" height="100" rx="3" fill="#059669" />
                    <rect x="200" y="85" width="24" height="65" rx="3" fill="#1e293b" />
                    <rect x="270" y="30" width="24" height="120" rx="3" fill="#059669" />
                    <rect x="340" y="45" width="24" height="105" rx="3" fill="#10b981" />

                    {/* Labels */}
                    <text x="56" y="165" fill="#64748b" fontSize="8" fontFamily="monospace">Mgu 1</text>
                    <text x="126" y="165" fill="#64748b" fontSize="8" fontFamily="monospace">Mgu 2</text>
                    <text x="196" y="165" fill="#64748b" fontSize="8" fontFamily="monospace">Mgu 3</text>
                    <text x="266" y="165" fill="#64748b" fontSize="8" fontFamily="monospace">Mgu 4</text>
                    <text x="336" y="165" fill="#64748b" fontSize="8" fontFamily="monospace">Mgu 5</text>
                  </svg>
                </div>
              </div>
            </div>

            {/* Recent Activity Log Lists */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Riwayat Aktivitas Admin (Log)</h3>
                  <p className="text-4xs text-slate-500">Jejak audit operasional sistem RR Property</p>
                </div>
                <span className="text-4xs text-slate-400 font-mono">Menampilkan 4 log terakhir</span>
              </div>

              <div className="divide-y divide-slate-100">
                {activityLogs.slice(0, 5).map((log) => (
                  <div key={log.id} className="py-3 flex justify-between items-start text-xs gap-3">
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                      <div>
                        <p className="text-slate-800 font-medium">{log.aktivitas}</p>
                        <span className="text-4xs text-slate-500 font-mono mt-0.5 block">
                          Oleh {log.userNama} ({log.role})
                        </span>
                      </div>
                    </div>
                    <span className="text-4xs font-mono text-slate-400 whitespace-nowrap">{log.tanggal}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. KELOLA PROPERTY (CRUD) */}
        {activeTab === "property" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              {/* Search properties */}
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari nama properti..."
                  value={searchPropertyTerm}
                  onChange={(e) => setSearchPropertyTerm(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:border-emerald-600 bg-slate-50 focus:bg-white"
                />
              </div>

              <div className="flex gap-2 w-full sm:w-auto">
                <select
                  value={filterPropertyCategory}
                  onChange={(e) => setFilterPropertyCategory(e.target.value)}
                  className="border border-slate-200 rounded-lg px-2 py-1.5 text-2xs focus:outline-none focus:border-emerald-600 bg-white"
                >
                  <option value="Semua">Kategori: Semua</option>
                  <option value="Rumah / Villa">Rumah / Villa</option>
                  <option value="Apartemen">Apartemen</option>
                  <option value="Tanah">Tanah</option>
                  <option value="Ruko / Komersial">Ruko / Komersial</option>
                </select>

                <button
                  onClick={() => {
                    setEditingPropertyId(null);
                    setPropertyForm({
                      nama: "",
                      harga: 1500000000,
                      lokasi: "Bandung",
                      luasTanah: 120,
                      luasBangunan: 90,
                      kamarTidur: 3,
                      kamarMandi: 2,
                      carport: 1,
                      sertifikat: "SHM",
                      deskripsi: "",
                      googleMaps: "",
                      fasilitas: ["Air PDAM", "PLN", "Keamanan 24 Jam"],
                      thumbnail: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
                      gallery: [],
                      metaTitle: "",
                      metaDescription: "",
                      developer: "RR Group",
                      kategori: "Rumah / Villa"
                    });
                    setCompressedImageMsg("");
                    setShowPropertyModal(true);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs px-4 py-1.5 rounded-lg flex items-center gap-1 transition-all active:scale-95 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Tambah Property
                </button>
              </div>
            </div>

            {/* Properties Listings Table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono font-medium text-4xs uppercase">
                    <th className="p-4">Foto / Nama Unit</th>
                    <th className="p-4">Lokasi</th>
                    <th className="p-4">Harga</th>
                    <th className="p-4">Spesifikasi</th>
                    <th className="p-4">Status / Cat</th>
                    <th className="p-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredProperties.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.thumbnail}
                            alt={p.nama}
                            className="w-10 h-10 rounded-lg object-cover border border-slate-200"
                          />
                          <div>
                            <span className="font-bold text-slate-900 block">{p.nama}</span>
                            <span className="text-4xs text-slate-400 font-mono">SLUG: {p.slug}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-slate-600">{p.lokasi}</td>
                      <td className="p-4 font-mono font-bold text-emerald-700">Rp {p.harga.toLocaleString("id-ID")}</td>
                      <td className="p-4">
                        <span className="text-slate-500 font-mono block text-4xs">
                          LT: {p.luasTanah}m² / LB: {p.luasBangunan}m²
                        </span>
                        <span className="text-slate-500 font-mono block text-4xs">
                          {p.kamarTidur} KT / {p.kamarMandi} KM
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 px-2 py-0.5 rounded text-4xs font-mono font-bold">
                          {p.kategori || "Rumah"}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-1.5 justify-center">
                          <button
                            onClick={() => {
                              setEditingPropertyId(p.id);
                              setPropertyForm(p);
                              setShowPropertyModal(true);
                            }}
                            className="p-1.5 rounded bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              setPropertyToDelete(p);
                            }}
                            className="p-1.5 rounded bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
                            title="Hapus"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. KELOLA LEADS (CRUD & EXPORTS) */}
        {activeTab === "leads" && (
          <div className="space-y-6 animate-fadeIn">
            {/* Filter and Export buttons */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari nama atau WhatsApp leads..."
                  value={searchLeadTerm}
                  onChange={(e) => setSearchLeadTerm(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:border-emerald-600 bg-slate-50 focus:bg-white"
                />
              </div>

              <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                <select
                  value={filterLeadStatus}
                  onChange={(e) => setFilterLeadStatus(e.target.value)}
                  className="border border-slate-200 rounded-lg px-2 py-1.5 text-2xs focus:outline-none focus:border-emerald-600 bg-white"
                >
                  <option value="Semua">Status: Semua</option>
                  <option value="New">New</option>
                  <option value="Follow Up">Follow Up</option>
                  <option value="Hot Prospect">Hot Prospect</option>
                  <option value="Survey">Survey</option>
                  <option value="Booking">Booking</option>
                  <option value="Closing">Closing</option>
                  <option value="Cancel">Cancel</option>
                </select>

                <button
                  onClick={handleExportLeadsCSV}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                  title="Unduh laporan dalam format file spreadsheet Excel CSV"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-600" /> Export CSV
                </button>

                <button
                  onClick={handlePrintLeads}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                  title="Print Cetak data leads"
                >
                  <Printer className="w-4 h-4" /> Print PDF
                </button>
              </div>
            </div>

            {/* Leads Table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono font-medium text-4xs uppercase">
                    <th className="p-4">Nama Lengkap</th>
                    <th className="p-4">WhatsApp / Kontak</th>
                    <th className="p-4">Properti Minat</th>
                    <th className="p-4">Tanggal Masuk</th>
                    <th className="p-4">PIC Marketing</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredLeads.map((l) => {
                    // Determine Status Colors
                    const statusStyles: Record<LeadStatus, string> = {
                      [LeadStatus.NEW]: "bg-blue-50 text-blue-700 border-blue-200",
                      [LeadStatus.FOLLOW_UP]: "bg-yellow-50 text-yellow-800 border-yellow-200",
                      [LeadStatus.HOT_PROSPECT]: "bg-orange-50 text-orange-700 border-orange-200",
                      [LeadStatus.SURVEY]: "bg-purple-50 text-purple-700 border-purple-200",
                      [LeadStatus.BOOKING]: "bg-indigo-50 text-indigo-700 border-indigo-200",
                      [LeadStatus.CLOSING]: "bg-emerald-50 text-emerald-800 border-emerald-200",
                      [LeadStatus.CANCEL]: "bg-rose-50 text-rose-700 border-rose-200"
                    };

                    return (
                      <tr key={l.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-4">
                          <span className="font-bold text-slate-900 block">{l.nama}</span>
                          <span className="text-4xs text-slate-400 font-mono">SRC: {l.sumberLeads}</span>
                        </td>
                        <td className="p-4">
                          <span className="block text-slate-800 font-medium font-mono">{l.whatsapp}</span>
                          <span className="block text-4xs text-slate-400 truncate max-w-[120px]">{l.email || "-"}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-slate-800 font-medium block">{l.minatProperty}</span>
                          <span className="text-4xs text-slate-400 font-mono">Budget: {l.budget}</span>
                        </td>
                        <td className="p-4 text-slate-500 font-mono">{l.tanggal}</td>
                        <td className="p-4 text-slate-600 font-medium">{l.marketingPic}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-4xs font-semibold border ${statusStyles[l.status] || "bg-slate-100"}`}>
                            {l.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-1.5 justify-center">
                            {/* Fast WA Link */}
                            <a
                              href={`https://wa.me/62${l.whatsapp.replace(/^0/, "")}?text=Halo%20Bapak%20Ibu%20${encodeURIComponent(l.nama)}%2C%20saya%20marketing%20RR%20Property%20Bandung...`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors"
                              title="Hubungi langsung via WhatsApp"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                            <button
                              onClick={() => {
                                setEditingLeadId(l.id);
                                setLeadForm(l);
                                setShowLeadModal(true);
                              }}
                              className="p-1.5 rounded bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
                              title="Ubah Status / Catatan"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                setLeadToDelete(l);
                              }}
                              className="p-1.5 rounded bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
                              title="Hapus Lead"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. KELOLA BANNER (PUBLIC SLIDES) */}
        {activeTab === "banners" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Banner Utama Website</h3>
                <p className="text-4xs text-slate-500">Gambar sirkulasi slide di halaman muka depan</p>
              </div>
              <button
                onClick={() => {
                  const id = "ban-" + Date.now();
                  addBanner({
                    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
                    title: "Promo Istimewa Akhir Tahun",
                    subtitle: "Diskon suku bunga KPR hingga 2.6%",
                    aktif: true,
                    urutan: banners.length + 1
                  });
                  triggerNotification("Banner demo baru ditambahkan!");
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs px-4 py-1.5 rounded-lg flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Tambah Banner
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {banners.map((b) => (
                <div key={b.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="h-40 bg-slate-100 relative">
                    <img src={b.image} alt={b.title} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 bg-slate-950/80 text-white text-4xs font-mono font-bold px-2 py-0.5 rounded">
                      Order: {b.urutan}
                    </span>
                  </div>
                  <div className="p-4 space-y-2">
                    <h4 className="font-bold text-sm text-slate-900">{b.title}</h4>
                    <p className="text-xs text-slate-500">{b.subtitle}</p>
                    <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                      <span className="text-3xs text-emerald-600 font-bold font-mono">
                        🟢 AKTIF (Dipasang di Landing Page)
                      </span>
                      <button
                        onClick={() => {
                          deleteBanner(b.id);
                          triggerNotification("Banner dihapus!");
                        }}
                        className="text-rose-600 hover:text-rose-500 text-xs font-semibold"
                      >
                        Hapus Banner
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. HERO WEBSITE */}
        {activeTab === "hero" && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6 animate-fadeIn">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Ubah Area Sambutan Hero Muka</h3>
              <p className="text-4xs text-slate-500">Edit headline utama dan sub-judul banner depan</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Headline Utama *</label>
                <input
                  type="text"
                  value={heroForm.judul}
                  onChange={(e) => setHeroForm({ ...heroForm, judul: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Sub-headline / Deskripsi Singkat *</label>
                <textarea
                  value={heroForm.subJudul}
                  rows={3}
                  onChange={(e) => setHeroForm({ ...heroForm, subJudul: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-emerald-600 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Background Image URL</label>
                  <input
                    type="text"
                    value={heroForm.background}
                    onChange={(e) => setHeroForm({ ...heroForm, background: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Teks Tombol CTA</label>
                  <input
                    type="text"
                    value={heroForm.buttonText}
                    onChange={(e) => setHeroForm({ ...heroForm, buttonText: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <button
                onClick={() => {
                  updateHeroSettings(heroForm);
                  triggerNotification("Ubah Banner Hero Berhasil!");
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-5 rounded-lg transition-all"
              >
                Simpan Setelan Hero
              </button>
            </div>
          </div>
        )}

        {/* 6. TESTIMONIALS */}
        {activeTab === "testimonials" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Ulasan Kepuasan Klien</h3>
                <p className="text-4xs text-slate-500">Tampilkan testimoni meyakinkan dari pembeli Bandung</p>
              </div>
              <button
                onClick={() => {
                  setEditingTestimonialId(null);
                  setTestimonialForm({
                    nama: "",
                    profesi: "Pembeli Rumah Dago",
                    isiTestimoni: "",
                    rating: 5,
                    foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80"
                  });
                  setShowTestimonialModal(true);
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs px-4 py-1.5 rounded-lg flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Tambah Testimoni
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3 relative">
                  <div className="flex items-center gap-2.5">
                    <img src={t.foto} alt={t.nama} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold text-xs text-slate-950">{t.nama}</h4>
                      <span className="text-4xs font-mono text-slate-400 block">{t.profesi}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 italic">"{t.isiTestimoni}"</p>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-100 text-xs">
                    <span className="text-amber-500">⭐ {t.rating} Stars</span>
                    <button
                      onClick={() => {
                        deleteTestimonial(t.id);
                        triggerNotification("Testimoni dihapus!");
                      }}
                      className="text-rose-600 hover:text-rose-500 font-semibold"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. KELOLA ARTIKEL */}
        {activeTab === "articles" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Edukasi Blog & Artikel Properti</h3>
                <p className="text-4xs text-slate-500">Kanal penulisan artikel SEO untuk menjaring traffic organik</p>
              </div>
              <button
                onClick={() => {
                  setEditingArticleId(null);
                  setArticleForm({
                    judul: "",
                    konten: "",
                    kategori: "Tips Properti",
                    tags: ["Bandung", "Beli Rumah"],
                    featuredImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
                    status: "Publish",
                    metaTitle: "",
                    metaDescription: ""
                  });
                  setShowArticleModal(true);
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs px-4 py-1.5 rounded-lg flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Tulis Artikel Baru
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.map((art) => (
                <div key={art.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col sm:flex-row">
                  <img src={art.featuredImage} alt={art.judul} className="sm:w-1/3 object-cover h-32 sm:h-auto" />
                  <div className="p-4 sm:w-2/3 flex flex-col justify-between space-y-2">
                    <div>
                      <span className="text-4xs font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold">
                        {art.kategori}
                      </span>
                      <h4 className="font-bold text-xs text-slate-900 mt-2 leading-snug">{art.judul}</h4>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-slate-100 text-2xs">
                      <span className="text-slate-400">{art.tanggal}</span>
                      <button
                        onClick={() => {
                          deleteArticle(art.id);
                          triggerNotification("Artikel dihapus!");
                        }}
                        className="text-rose-600 hover:text-rose-500 font-semibold"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 8. FAQ */}
        {activeTab === "faqs" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Pertanyaan yang Sering Diajukan</h3>
                <p className="text-4xs text-slate-500">Edit pertanyaan-jawaban akordeon di landing depan</p>
              </div>
              <button
                onClick={() => {
                  setEditingFaqId(null);
                  setFaqForm({ pertanyaan: "", jawaban: "" });
                  setShowFaqModal(true);
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs px-4 py-1.5 rounded-lg flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Tambah FAQ
              </button>
            </div>

            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.id} className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-xs text-slate-950">Q: {f.pertanyaan}</h4>
                    <button
                      onClick={() => {
                        deleteFaq(f.id);
                        triggerNotification("FAQ Dihapus!");
                      }}
                      className="text-rose-600 text-3xs font-semibold hover:underline"
                    >
                      Hapus
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">A: {f.jawaban}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 9. KONTAK */}
        {activeTab === "contacts" && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6 animate-fadeIn">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Pengaturan Alamat Kontak Kantor & Social Media</h3>
              <p className="text-4xs text-slate-500">Atur nomor WhatsApp target leads dan email marketing utama</p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nomor WhatsApp Target Hotline *</label>
                  <input
                    type="text"
                    value={contactForm.whatsapp}
                    onChange={(e) => setContactForm({ ...contactForm, whatsapp: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600 font-mono"
                  />
                  <p className="text-3xs text-slate-400 mt-1">Masukkan format lokal lengkap (misal: 081324421411).</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Support Resmi</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Alamat Kantor Lengkap</label>
                <textarea
                  value={contactForm.alamatKantor}
                  rows={2}
                  onChange={(e) => setContactForm({ ...contactForm, alamatKantor: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Instagram Link</label>
                  <input
                    type="text"
                    value={contactForm.instagram}
                    onChange={(e) => setContactForm({ ...contactForm, instagram: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">TikTok Link</label>
                  <input
                    type="text"
                    value={contactForm.tiktok}
                    onChange={(e) => setContactForm({ ...contactForm, tiktok: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Facebook Link</label>
                  <input
                    type="text"
                    value={contactForm.facebook}
                    onChange={(e) => setContactForm({ ...contactForm, facebook: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <button
                onClick={() => {
                  updateContactSettings(contactForm);
                  triggerNotification("Kontak & Sosmed berhasil disimpan!");
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-5 rounded-lg"
              >
                Simpan Setelan Kontak
              </button>
            </div>
          </div>
        )}

        {/* 10. SETELAN SEO */}
        {activeTab === "seo" && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6 animate-fadeIn">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Optimasi Search Engine (SEO) & Analytics</h3>
              <p className="text-4xs text-slate-500">Konfigurasi script penunjang traffic dan ranking Google search</p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Meta Global Title *</label>
                  <input
                    type="text"
                    value={seoForm.metaTitle}
                    onChange={(e) => setSeoForm({ ...seoForm, metaTitle: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Keywords Pencarian (Koma Separator)</label>
                  <input
                    type="text"
                    value={seoForm.keywords}
                    onChange={(e) => setSeoForm({ ...seoForm, keywords: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Meta Global Description</label>
                <textarea
                  value={seoForm.metaDescription}
                  rows={2}
                  onChange={(e) => setSeoForm({ ...seoForm, metaDescription: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">ID Google Analytics (Tag)</label>
                  <input
                    type="text"
                    value={seoForm.googleAnalytics}
                    onChange={(e) => setSeoForm({ ...seoForm, googleAnalytics: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">ID Facebook Meta Pixel</label>
                  <input
                    type="text"
                    value={seoForm.metaPixelFacebook}
                    onChange={(e) => setSeoForm({ ...seoForm, metaPixelFacebook: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                  <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                    <Download className="w-4 h-4 text-emerald-600" /> Unduh Sitemap.xml
                  </h4>
                  <p className="text-4xs text-slate-500 mt-1">Sitemap dinamis untuk Google Search Console</p>
                  <button
                    onClick={() => {
                      const bytes = new Blob([seoForm.sitemapXml], { type: "text/xml" });
                      const url = URL.createObjectURL(bytes);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = "sitemap.xml";
                      a.click();
                      triggerNotification("Sitemap.xml berhasil didownload!");
                    }}
                    className="mt-3 bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 px-3 py-1 text-2xs rounded font-semibold font-mono"
                  >
                    Download sitemap.xml
                  </button>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                  <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                    <Download className="w-4 h-4 text-emerald-600" /> Unduh Robots.txt
                  </h4>
                  <p className="text-4xs text-slate-500 mt-1">Rule indeksasi crawler bot Google/Bing</p>
                  <button
                    onClick={() => {
                      const bytes = new Blob([seoForm.robotsTxt], { type: "text/plain" });
                      const url = URL.createObjectURL(bytes);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = "robots.txt";
                      a.click();
                      triggerNotification("Robots.txt didownload!");
                    }}
                    className="mt-3 bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 px-3 py-1 text-2xs rounded font-semibold font-mono"
                  >
                    Download robots.txt
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  updateSeoSettings(seoForm);
                  triggerNotification("Setelan SEO tersimpan!");
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-5 rounded-lg"
              >
                Simpan Setelan SEO
              </button>
            </div>
          </div>
        )}

        {/* 11. DESAIN & BRAND */}
        {activeTab === "website" && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6 animate-fadeIn">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Pengaturan Identitas Visual & Slogan Website</h3>
              <p className="text-4xs text-slate-500">Ganti logo tulisan, warna utama, dan teks kaki footer</p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Teks Logo Utama *</label>
                  <input
                    type="text"
                    value={webForm.logoText}
                    onChange={(e) => setWebForm({ ...webForm, logoText: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Slogan Banner Muka *</label>
                  <input
                    type="text"
                    value={webForm.slogan}
                    onChange={(e) => setWebForm({ ...webForm, slogan: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Teks Penjelasan Footer Kaki</label>
                <textarea
                  value={webForm.footerText}
                  rows={2}
                  onChange={(e) => setWebForm({ ...webForm, footerText: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Teks Hak Cipta (Copyright)</label>
                  <input
                    type="text"
                    value={webForm.copyright}
                    onChange={(e) => setWebForm({ ...webForm, copyright: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Favicon Image URL</label>
                  <input
                    type="text"
                    value={webForm.favicon}
                    onChange={(e) => setWebForm({ ...webForm, favicon: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600 font-mono"
                  />
                </div>
              </div>

              <button
                onClick={() => {
                  updateWebSettings(webForm);
                  triggerNotification("Setelan brand website diperbarui!");
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-5 rounded-lg"
              >
                Simpan Setelan Brand
              </button>
            </div>
          </div>
        )}

        {/* 12. USER MANAGEMENT */}
        {activeTab === "users" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Kelola Anggota Pengguna Admin</h3>
                <p className="text-4xs text-slate-500">Kelola akses tim marketing, editor, dan administrator</p>
              </div>
              {isSuperAdmin ? (
                <button
                  onClick={() => setShowUserModal(true)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs px-4 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Tambah User Admin
                </button>
              ) : (
                <span className="text-3xs text-rose-500 bg-rose-50 border border-rose-100 px-2.5 py-1 rounded font-mono">
                  🔒 Butuh Akses Super Admin
                </span>
              )}
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono font-medium text-4xs uppercase">
                    <th className="p-4">Nama Pengguna</th>
                    <th className="p-4">Email Kantor</th>
                    <th className="p-4">Hak Akses / Role</th>
                    <th className="p-4">Tanggal Gabung</th>
                    <th className="p-4">Status Akun</th>
                    <th className="p-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-bold text-slate-900">{u.nama}</td>
                      <td className="p-4 font-mono">{u.email}</td>
                      <td className="p-4 font-bold font-mono text-emerald-700 text-3xs uppercase">{u.role}</td>
                      <td className="p-4 text-slate-500 font-mono">{u.tanggalDibuat}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-4xs font-bold ${u.aktif ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-slate-100 text-slate-500"}`}>
                          {u.aktif ? "AKTIF" : "NONAKTIF"}
                        </span>
                      </td>
                      <td className="p-4">
                        {isSuperAdmin && u.id !== currentUser.id ? (
                          <div className="flex justify-center gap-1.5">
                            <button
                              onClick={() => {
                                updateUser(u.id, { aktif: !u.aktif });
                                triggerNotification(`Status ${u.nama} diperbarui!`);
                              }}
                              className="px-2 py-1 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded text-3xs font-semibold"
                            >
                              Toggle Status
                            </button>
                            <button
                              onClick={() => {
                                setUserToDelete(u);
                              }}
                              className="p-1 text-rose-600 hover:bg-rose-50 rounded"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-4xs text-slate-400 italic text-center block">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 13. BACKUP DATABASE (MIGRATE / RESTORE) */}
        {activeTab === "backup" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Back up tools */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <Database className="w-5 h-5 text-emerald-600" /> Pencadangan Database (Backup)
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Amankan seluruh data properti, log aktivitas admin, pengaturan SEO, sitemap, dan data leads dengan mengunduh file cadangan mentah JSON ber-enkripsi.
                </p>

                <div className="flex gap-2.5 pt-3">
                  <button
                    onClick={() => {
                      triggerBackup("Manual");
                      triggerNotification("Berhasil mencadangkan database!");
                    }}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2 px-4 rounded-lg flex items-center gap-1"
                  >
                    Mulai Backup Manual
                  </button>

                  <button
                    onClick={downloadDatabase}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2 px-4 rounded-lg flex items-center gap-1"
                  >
                    <Download className="w-4 h-4" /> Download File .JSON
                  </button>
                </div>
              </div>

              {/* Restore tools */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <Upload className="w-5 h-5 text-emerald-600" /> Pulihkan Database (Restore)
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Kembalikan atau pindahkan data RR Property ke versi sebelumnya dengan mengunggah file backup JSON resmi.
                </p>

                <div className="pt-2">
                  <label className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold py-2 px-4 rounded-lg cursor-pointer inline-flex items-center gap-1.5">
                    <Upload className="w-4 h-4" /> Unggah & Restore File Backup
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleDatabaseUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Backups file lists */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-900 text-sm mb-4">Daftar Cadangan Terakhir</h3>
              <div className="divide-y divide-slate-100">
                {backups.map((b) => (
                  <div key={b.id} className="py-3 flex justify-between items-center text-xs">
                    <div>
                      <span className="font-bold font-mono text-slate-800 block">{b.namaFile}</span>
                      <span className="text-4xs text-slate-400 font-mono">
                        Ukuran: {b.ukuran} | Tipe: {b.tipe} | Dibuat: {b.tanggal}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        deleteBackup(b.id);
                        triggerNotification("Backup dihapus!");
                      }}
                      className="text-rose-600 hover:text-rose-500 font-semibold"
                    >
                      Hapus
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* =========================================================================
          MODALS & DIALOG WINDOWS (ADMIN PANEL COMPLIANCE FOR DYNAMIC CRUD EDITS)
          ========================================================================= */}

      {/* A. Property Editor Modal */}
      {showPropertyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/70" onClick={() => setShowPropertyModal(false)} />
          <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto z-10 p-6 sm:p-8 space-y-6 shadow-2xl relative text-xs">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-2">
              {editingPropertyId ? "Edit Unit Properti" : "Tambah Properti Baru"}
            </h3>

            <form onSubmit={handleSaveProperty} className="space-y-4">
              {/* Nama Property */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nama Properti *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: The Hills Villa Dago Pakar"
                  value={propertyForm.nama}
                  onChange={(e) => setPropertyForm({ ...propertyForm, nama: e.target.value })}
                  className="w-full border border-slate-200 rounded px-3 py-1.5 focus:outline-none focus:border-emerald-600 font-bold"
                />
              </div>

              {/* Harga & Lokasi */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Harga (Rupiah) *</label>
                  <input
                    type="number"
                    required
                    value={propertyForm.harga}
                    onChange={(e) => setPropertyForm({ ...propertyForm, harga: Number(e.target.value) })}
                    className="w-full border border-slate-200 rounded px-3 py-1.5 focus:outline-none focus:border-emerald-600 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Lokasi Wilayah *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Dago Pakar, Bandung"
                    value={propertyForm.lokasi}
                    onChange={(e) => setPropertyForm({ ...propertyForm, lokasi: e.target.value })}
                    className="w-full border border-slate-200 rounded px-3 py-1.5 focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              {/* Spesifikasi teknis */}
              <div className="grid grid-cols-5 gap-2">
                <div>
                  <label className="block text-4xs font-bold text-slate-700 mb-1">Luas Tanah (m²)</label>
                  <input
                    type="number"
                    value={propertyForm.luasTanah}
                    onChange={(e) => setPropertyForm({ ...propertyForm, luasTanah: Number(e.target.value) })}
                    className="w-full border border-slate-200 rounded p-1.5 focus:outline-none focus:border-emerald-600 text-center"
                  />
                </div>
                <div>
                  <label className="block text-4xs font-bold text-slate-700 mb-1">Luas Bangunan (m²)</label>
                  <input
                    type="number"
                    value={propertyForm.luasBangunan}
                    onChange={(e) => setPropertyForm({ ...propertyForm, luasBangunan: Number(e.target.value) })}
                    className="w-full border border-slate-200 rounded p-1.5 focus:outline-none focus:border-emerald-600 text-center"
                  />
                </div>
                <div>
                  <label className="block text-4xs font-bold text-slate-700 mb-1">Kamar Tidur</label>
                  <input
                    type="number"
                    value={propertyForm.kamarTidur}
                    onChange={(e) => setPropertyForm({ ...propertyForm, kamarTidur: Number(e.target.value) })}
                    className="w-full border border-slate-200 rounded p-1.5 focus:outline-none focus:border-emerald-600 text-center"
                  />
                </div>
                <div>
                  <label className="block text-4xs font-bold text-slate-700 mb-1">Kamar Mandi</label>
                  <input
                    type="number"
                    value={propertyForm.kamarMandi}
                    onChange={(e) => setPropertyForm({ ...propertyForm, kamarMandi: Number(e.target.value) })}
                    className="w-full border border-slate-200 rounded p-1.5 focus:outline-none focus:border-emerald-600 text-center"
                  />
                </div>
                <div>
                  <label className="block text-4xs font-bold text-slate-700 mb-1">Carport</label>
                  <input
                    type="number"
                    value={propertyForm.carport}
                    onChange={(e) => setPropertyForm({ ...propertyForm, carport: Number(e.target.value) })}
                    className="w-full border border-slate-200 rounded p-1.5 focus:outline-none focus:border-emerald-600 text-center"
                  />
                </div>
              </div>

              {/* Kategori & Sertifikat */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kategori Jenis Properti *</label>
                  <select
                    value={propertyForm.kategori}
                    onChange={(e) => setPropertyForm({ ...propertyForm, kategori: e.target.value })}
                    className="w-full border border-slate-200 rounded px-3 py-1.5 focus:outline-none bg-white"
                  >
                    <option value="Rumah / Villa">Rumah / Villa</option>
                    <option value="Apartemen">Apartemen</option>
                    <option value="Tanah">Tanah</option>
                    <option value="Ruko / Komersial">Ruko / Komersial</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Sertifikat Legalitas</label>
                  <input
                    type="text"
                    placeholder="Contoh: SHM (Sertifikat Hak Milik)"
                    value={propertyForm.sertifikat}
                    onChange={(e) => setPropertyForm({ ...propertyForm, sertifikat: e.target.value })}
                    className="w-full border border-slate-200 rounded px-3 py-1.5 focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              {/* Deskripsi */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Deskripsi Properti *</label>
                <textarea
                  rows={3}
                  value={propertyForm.deskripsi}
                  onChange={(e) => setPropertyForm({ ...propertyForm, deskripsi: e.target.value })}
                  className="w-full border border-slate-200 rounded p-2 focus:outline-none focus:border-emerald-600 resize-none"
                  placeholder="Ceritakan keunggulan sirkulasi udara, keamanan, akses tol, view taman, dll..."
                />
              </div>

              {/* Drag & Drop Simulated Image Upload with compression */}
              <div className="border-t border-slate-100 pt-4">
                <label className="block font-bold text-slate-700 mb-1">Simulasi Unggah Thumbnail Properti (Drag & Drop / Compress)</label>
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors ${
                    dragActive ? "border-emerald-600 bg-emerald-50" : "border-slate-200 bg-slate-50 hover:bg-slate-100/50"
                  }`}
                >
                  <p className="text-2xs text-slate-500">
                    Geser (drag) file gambar hunian ke sini, atau klik untuk unggah dari komputer.
                  </p>
                  <p className="text-4xs text-slate-400 mt-1 uppercase font-mono">Auto compress to WebP optimized</p>
                  {compressedImageMsg && (
                    <p className="text-emerald-700 font-semibold text-2xs mt-3 bg-emerald-100 py-1 px-3 rounded inline-block">
                      {compressedImageMsg}
                    </p>
                  )}
                </div>
              </div>

              {/* Manual URL Thumbnail alternative */}
              <div>
                <label className="block text-4xs font-bold text-slate-500 mb-1">Atau Gunakan Direct URL Gambar</label>
                <input
                  type="text"
                  value={propertyForm.thumbnail}
                  onChange={(e) => setPropertyForm({ ...propertyForm, thumbnail: e.target.value })}
                  className="w-full border border-slate-100 rounded px-3 py-1 text-4xs focus:outline-none font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-200 pt-4 mt-6">
                <button
                  type="button"
                  onClick={() => setShowPropertyModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded text-slate-600 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-bold"
                >
                  Simpan Unit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* B. Leads Editor Modal */}
      {showLeadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/70" onClick={() => setShowLeadModal(false)} />
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 z-10 space-y-4 shadow-2xl text-xs">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              Ubah Status / Catatan Leads
            </h3>

            <form onSubmit={handleSaveLead} className="space-y-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama Leads</label>
                <input
                  type="text"
                  value={leadForm.nama}
                  disabled
                  className="w-full border border-slate-200 bg-slate-50 rounded px-3 py-1.5 text-slate-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Status Prospek *</label>
                <select
                  value={leadForm.status}
                  onChange={(e) => setLeadForm({ ...leadForm, status: e.target.value as LeadStatus })}
                  className="w-full border border-slate-200 rounded px-3 py-1.5 bg-white font-bold text-slate-900"
                >
                  <option value="New">New</option>
                  <option value="Follow Up">Follow Up</option>
                  <option value="Hot Prospect">Hot Prospect</option>
                  <option value="Survey">Survey</option>
                  <option value="Booking">Booking</option>
                  <option value="Closing">Closing</option>
                  <option value="Cancel">Cancel</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Catatan Tambahan Sales PIC</label>
                <textarea
                  rows={3}
                  value={leadForm.catatan}
                  onChange={(e) => setLeadForm({ ...leadForm, catatan: e.target.value })}
                  className="w-full border border-slate-200 rounded p-2 resize-none"
                  placeholder="Tulis riwayat telepon, keberatan harga klien, atau jadwal janji temu..."
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => setShowLeadModal(false)}
                  className="px-3 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-bold"
                >
                  Simpan Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* C. FAQ Editor Modal */}
      {showFaqModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/70" onClick={() => setShowFaqModal(false)} />
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 z-10 space-y-4 shadow-2xl text-xs">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              Kelola FAQ Pertanyaan
            </h3>
            <form onSubmit={handleSaveFaq} className="space-y-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pertanyaan FAQ</label>
                <input
                  type="text"
                  required
                  value={faqForm.pertanyaan}
                  onChange={(e) => setFaqForm({ ...faqForm, pertanyaan: e.target.value })}
                  className="w-full border border-slate-200 rounded p-2"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Jawaban FAQ</label>
                <textarea
                  rows={4}
                  required
                  value={faqForm.jawaban}
                  onChange={(e) => setFaqForm({ ...faqForm, jawaban: e.target.value })}
                  className="w-full border border-slate-200 rounded p-2 resize-none"
                />
              </div>
              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button type="button" onClick={() => setShowFaqModal(false)} className="px-3 py-1.5 text-slate-500">Batal</button>
                <button type="submit" className="px-4 py-1.5 bg-emerald-600 text-white font-bold rounded">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* D. User Access Adder Modal */}
      {showUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/70" onClick={() => setShowUserModal(false)} />
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 z-10 space-y-4 shadow-2xl text-xs">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              Tambah Pengguna Admin Baru
            </h3>
            <form onSubmit={handleSaveUser} className="space-y-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  value={userForm.nama}
                  onChange={(e) => setUserForm({ ...userForm, nama: e.target.value })}
                  className="w-full border border-slate-200 rounded p-2"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Email Kantor Resmi *</label>
                <input
                  type="email"
                  required
                  value={userForm.email}
                  onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                  className="w-full border border-slate-200 rounded p-2 font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Hak Akses (Role) *</label>
                <select
                  value={userForm.role}
                  onChange={(e) => setUserForm({ ...userForm, role: e.target.value as UserRole })}
                  className="w-full border border-slate-200 rounded p-2 bg-white"
                >
                  <option value={UserRole.ADMIN_MARKETING}>Admin Marketing</option>
                  <option value={UserRole.EDITOR}>Editor Konten</option>
                  <option value={UserRole.SUPER_ADMIN}>Super Admin</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button type="button" onClick={() => setShowUserModal(false)} className="px-3 py-1.5 text-slate-500">Batal</button>
                <button type="submit" className="px-4 py-1.5 bg-emerald-600 text-white font-bold rounded">Tambah User</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Custom Deletion Confirmation Modals */}
      {propertyToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/70" onClick={() => setPropertyToDelete(null)} />
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 z-10 space-y-4 shadow-2xl text-xs">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
              <span className="text-rose-600 font-bold font-mono">⚠️ Konfirmasi Hapus</span>
            </h3>
            <p className="text-slate-600">
              Apakah Anda yakin ingin menghapus properti <strong className="text-slate-950 font-bold">"{propertyToDelete.nama}"</strong>? Tindakan ini permanen dan tidak dapat dibatalkan.
            </p>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setPropertyToDelete(null)}
                className="px-4 py-2 border border-slate-200 rounded text-slate-600 hover:bg-slate-50 font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteProperty(propertyToDelete.id);
                  triggerNotification("Properti berhasil dihapus!");
                  setPropertyToDelete(null);
                }}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded font-bold cursor-pointer"
              >
                Hapus Unit
              </button>
            </div>
          </div>
        </div>
      )}

      {leadToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/70" onClick={() => setLeadToDelete(null)} />
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 z-10 space-y-4 shadow-2xl text-xs">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
              <span className="text-rose-600 font-bold font-mono">⚠️ Konfirmasi Hapus Lead</span>
            </h3>
            <p className="text-slate-600">
              Apakah Anda yakin ingin menghapus lead <strong className="text-slate-950 font-bold">"{leadToDelete.nama}"</strong> dari sistem?
            </p>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setLeadToDelete(null)}
                className="px-4 py-2 border border-slate-200 rounded text-slate-600 hover:bg-slate-50 font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteLead(leadToDelete.id);
                  triggerNotification("Leads terhapus!");
                  setLeadToDelete(null);
                }}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded font-bold cursor-pointer"
              >
                Hapus Lead
              </button>
            </div>
          </div>
        </div>
      )}

      {userToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/70" onClick={() => setUserToDelete(null)} />
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 z-10 space-y-4 shadow-2xl text-xs">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
              <span className="text-rose-600 font-bold font-mono">⚠️ Konfirmasi Hapus Akses</span>
            </h3>
            <p className="text-slate-600">
              Apakah Anda yakin ingin menghapus akses admin <strong className="text-slate-950 font-bold">"{userToDelete.nama}"</strong>?
            </p>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setUserToDelete(null)}
                className="px-4 py-2 border border-slate-200 rounded text-slate-600 hover:bg-slate-50 font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteUser(userToDelete.id);
                  triggerNotification("User dihapus!");
                  setUserToDelete(null);
                }}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded font-bold cursor-pointer"
              >
                Hapus Akses
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
