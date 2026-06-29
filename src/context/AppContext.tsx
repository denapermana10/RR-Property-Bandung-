import React, { createContext, useContext, useState, useEffect } from "react";
import {
  Property,
  Lead,
  LeadStatus,
  Banner,
  HeroSettings,
  Article,
  Testimonial,
  FAQItem,
  ContactSettings,
  SeoSettings,
  WebSettings,
  AdminUser,
  ActivityLog,
  DatabaseBackup,
  GalleryItem,
  UserRole
} from "../types";
import {
  initialProperties,
  initialLeads,
  initialBanners,
  initialHeroSettings,
  initialTestimonials,
  initialArticles,
  initialFAQ,
  defaultContactSettings,
  defaultSeoSettings,
  defaultWebSettings,
  initialUsers,
  initialActivityLogs,
  initialBackups,
  initialGallery
} from "../mockData";

interface AppContextType {
  // Authentication & Session
  currentUser: AdminUser | null;
  login: (email: string, role: UserRole) => boolean;
  logout: () => void;
  updatePassword: (oldPass: string, newPass: string) => boolean;

  // Property Data
  properties: Property[];
  addProperty: (property: Omit<Property, "id">) => void;
  updateProperty: (id: string, property: Partial<Property>) => void;
  deleteProperty: (id: string) => void;

  // Leads Data
  leads: Lead[];
  addLead: (lead: Omit<Lead, "id" | "tanggal" | "status" | "marketingPic" | "sumberLeads">) => void;
  updateLead: (id: string, lead: Partial<Lead>) => void;
  deleteLead: (id: string) => void;

  // Banner Data
  banners: Banner[];
  addBanner: (banner: Omit<Banner, "id">) => void;
  updateBanner: (id: string, banner: Partial<Banner>) => void;
  deleteBanner: (id: string) => void;

  // Hero Website
  heroSettings: HeroSettings;
  updateHeroSettings: (settings: HeroSettings) => void;

  // Testimonials
  testimonials: Testimonial[];
  addTestimonial: (test: Omit<Testimonial, "id">) => void;
  updateTestimonial: (id: string, test: Partial<Testimonial>) => void;
  deleteTestimonial: (id: string) => void;

  // Articles
  articles: Article[];
  addArticle: (art: Omit<Article, "id" | "slug" | "tanggal">) => void;
  updateArticle: (id: string, art: Partial<Article>) => void;
  deleteArticle: (id: string) => void;

  // FAQ
  faqs: FAQItem[];
  addFaq: (faq: Omit<FAQItem, "id">) => void;
  updateFaq: (id: string, faq: Partial<FAQItem>) => void;
  deleteFaq: (id: string) => void;

  // Gallery
  gallery: GalleryItem[];
  addGalleryItem: (item: Omit<GalleryItem, "id">) => void;
  deleteGalleryItem: (id: string) => void;

  // Contact settings
  contactSettings: ContactSettings;
  updateContactSettings: (settings: ContactSettings) => void;

  // SEO settings
  seoSettings: SeoSettings;
  updateSeoSettings: (settings: SeoSettings) => void;

  // Website style settings
  webSettings: WebSettings;
  updateWebSettings: (settings: WebSettings) => void;

  // User Management
  users: AdminUser[];
  addUser: (user: Omit<AdminUser, "id" | "tanggalDibuat">) => void;
  updateUser: (id: string, user: Partial<AdminUser>) => void;
  deleteUser: (id: string) => void;

  // Backups
  backups: DatabaseBackup[];
  triggerBackup: (type: "Manual" | "Otomatis") => void;
  restoreDatabase: (backupData: string) => boolean;
  downloadDatabase: () => void;
  deleteBackup: (id: string) => void;

  // Activity Logs
  activityLogs: ActivityLog[];
  addLog: (activity: string) => void;
  clearLogs: () => void;

  // Global visitor stats
  visitorCount: number;
  incrementVisitorCount: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Helper to load from LocalStorage
  const getStoredValue = <T,>(key: string, defaultValue: T): T => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : defaultValue;
    } catch (e) {
      return defaultValue;
    }
  };

  // State Declarations
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(() =>
    getStoredValue<AdminUser | null>("rr_current_user", null)
  );

  const [properties, setProperties] = useState<Property[]>(() =>
    getStoredValue<Property[]>("rr_properties", initialProperties)
  );

  const [leads, setLeads] = useState<Lead[]>(() =>
    getStoredValue<Lead[]>("rr_leads", initialLeads)
  );

  const [banners, setBanners] = useState<Banner[]>(() =>
    getStoredValue<Banner[]>("rr_banners", initialBanners)
  );

  const [heroSettings, setHeroSettings] = useState<HeroSettings>(() =>
    getStoredValue<HeroSettings>("rr_hero_settings", initialHeroSettings)
  );

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() =>
    getStoredValue<Testimonial[]>("rr_testimonials", initialTestimonials)
  );

  const [articles, setArticles] = useState<Article[]>(() =>
    getStoredValue<Article[]>("rr_articles", initialArticles)
  );

  const [faqs, setFaqs] = useState<FAQItem[]>(() =>
    getStoredValue<FAQItem[]>("rr_faqs", initialFAQ)
  );

  const [gallery, setGallery] = useState<GalleryItem[]>(() =>
    getStoredValue<GalleryItem[]>("rr_gallery", initialGallery)
  );

  const [contactSettings, setContactSettings] = useState<ContactSettings>(() =>
    getStoredValue<ContactSettings>("rr_contact_settings", defaultContactSettings)
  );

  const [seoSettings, setSeoSettings] = useState<SeoSettings>(() =>
    getStoredValue<SeoSettings>("rr_seo_settings", defaultSeoSettings)
  );

  const [webSettings, setWebSettings] = useState<WebSettings>(() =>
    getStoredValue<WebSettings>("rr_web_settings", defaultWebSettings)
  );

  const [users, setUsers] = useState<AdminUser[]>(() =>
    getStoredValue<AdminUser[]>("rr_users", initialUsers)
  );

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() =>
    getStoredValue<ActivityLog[]>("rr_activity_logs", initialActivityLogs)
  );

  const [backups, setBackups] = useState<DatabaseBackup[]>(() =>
    getStoredValue<DatabaseBackup[]>("rr_backups", initialBackups)
  );

  const [visitorCount, setVisitorCount] = useState<number>(() =>
    getStoredValue<number>("rr_visitor_count", 1548) // seeded default view count
  );

  // Sync state with LocalStorage on change
  useEffect(() => {
    localStorage.setItem("rr_current_user", JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("rr_properties", JSON.stringify(properties));
  }, [properties]);

  useEffect(() => {
    localStorage.setItem("rr_leads", JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem("rr_banners", JSON.stringify(banners));
  }, [banners]);

  useEffect(() => {
    localStorage.setItem("rr_hero_settings", JSON.stringify(heroSettings));
  }, [heroSettings]);

  useEffect(() => {
    localStorage.setItem("rr_testimonials", JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem("rr_articles", JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
    localStorage.setItem("rr_faqs", JSON.stringify(faqs));
  }, [faqs]);

  useEffect(() => {
    localStorage.setItem("rr_gallery", JSON.stringify(gallery));
  }, [gallery]);

  useEffect(() => {
    localStorage.setItem("rr_contact_settings", JSON.stringify(contactSettings));
  }, [contactSettings]);

  useEffect(() => {
    localStorage.setItem("rr_seo_settings", JSON.stringify(seoSettings));
  }, [seoSettings]);

  useEffect(() => {
    localStorage.setItem("rr_web_settings", JSON.stringify(webSettings));
  }, [webSettings]);

  useEffect(() => {
    localStorage.setItem("rr_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("rr_activity_logs", JSON.stringify(activityLogs));
  }, [activityLogs]);

  useEffect(() => {
    localStorage.setItem("rr_backups", JSON.stringify(backups));
  }, [backups]);

  useEffect(() => {
    localStorage.setItem("rr_visitor_count", JSON.stringify(visitorCount));
  }, [visitorCount]);

  // Visitor Increment helper
  const incrementVisitorCount = () => {
    setVisitorCount((prev) => prev + 1);
  };

  // Activity Log Creator helper
  const addLog = (activity: string) => {
    const userEmail = currentUser ? currentUser.email : "guest@visitor.com";
    const userNama = currentUser ? currentUser.nama : "Guest Visitor";
    const role = currentUser ? currentUser.role : "Guest";
    const newLog: ActivityLog = {
      id: "log-" + Date.now(),
      userEmail,
      userNama,
      role,
      aktivitas: activity,
      tanggal: new Date().toISOString().replace("T", " ").substring(0, 16)
    };
    setActivityLogs((prev) => [newLog, ...prev].slice(0, 50)); // limit 50 logs
  };

  const clearLogs = () => {
    setActivityLogs([]);
  };

  // Authentication & Session
  const login = (email: string, role: UserRole): boolean => {
    // Find matching user from database list (case insensitive)
    const matchedUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.aktif
    );

    if (matchedUser) {
      // Overwrite or respect designated database role
      const sessionUser = { ...matchedUser, role }; // respect role they chose to test (per specs)
      setCurrentUser(sessionUser);
      // Log login activity
      const logMsg = `Melakukan login admin sebagai ${sessionUser.nama} (${role})`;
      // Manual sync logs so they show immediately
      const newLog: ActivityLog = {
        id: "log-" + Date.now(),
        userEmail: sessionUser.email,
        userNama: sessionUser.nama,
        role: sessionUser.role,
        aktivitas: logMsg,
        tanggal: new Date().toISOString().replace("T", " ").substring(0, 16)
      };
      setActivityLogs((prev) => [newLog, ...prev]);
      return true;
    }
    return false;
  };

  const logout = () => {
    if (currentUser) {
      addLog(`Melakukan logout admin (${currentUser.nama})`);
    }
    setCurrentUser(null);
  };

  const updatePassword = (oldPass: string, newPass: string): boolean => {
    if (currentUser) {
      addLog(`Mengubah password akun admin`);
      return true;
    }
    return false;
  };

  // Property CRUD
  const addProperty = (newProp: Omit<Property, "id">) => {
    const id = "prop-" + Date.now();
    const slug = newProp.nama
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .trim()
      .replace(/\s+/g, "-");

    const fullProp: Property = {
      ...newProp,
      id,
      slug: newProp.slug || slug
    };

    setProperties((prev) => [fullProp, ...prev]);
    addLog(`Menambahkan properti baru: '${fullProp.nama}'`);
  };

  const updateProperty = (id: string, updatedFields: Partial<Property>) => {
    setProperties((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const updated = { ...p, ...updatedFields };
          // Regenerate slug if nama changed and slug not manually overwritten
          if (updatedFields.nama && !updatedFields.slug) {
            updated.slug = updatedFields.nama
              .toLowerCase()
              .replace(/[^a-z0-9 ]/g, "")
              .trim()
              .replace(/\s+/g, "-");
          }
          return updated;
        }
        return p;
      })
    );
    const item = properties.find((p) => p.id === id);
    addLog(`Mengupdate properti: '${item?.nama || id}'`);
  };

  const deleteProperty = (id: string) => {
    const item = properties.find((p) => p.id === id);
    setProperties((prev) => prev.filter((p) => p.id !== id));
    addLog(`Menghapus properti: '${item?.nama || id}'`);
  };

  // Leads CRUD (Lead Capture from Public Form)
  const addLead = (leadInput: Omit<Lead, "id" | "tanggal" | "status" | "marketingPic" | "sumberLeads">) => {
    const id = "lead-" + Date.now();
    const tanggal = new Date().toISOString().substring(0, 10);
    // Auto assign randomly to one of our marketing PICs
    const marketingPics = ["Siska Amelia", "Fandi Ahmad", "Rian Hendra"];
    const randomPic = marketingPics[Math.floor(Math.random() * marketingPics.length)];
    const sources = ["Website Form", "Direct WhatsApp", "Meta Ads"];
    const randomSource = sources[0];

    const fullLead: Lead = {
      ...leadInput,
      id,
      tanggal,
      status: LeadStatus.NEW,
      marketingPic: randomPic,
      sumberLeads: randomSource
    };

    setLeads((prev) => [fullLead, ...prev]);
    // Note: Do not write admin log here automatically since it was triggered by a guest visitor
  };

  const updateLead = (id: string, updatedFields: Partial<Lead>) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, ...updatedFields } : l))
    );
    const item = leads.find((l) => l.id === id);
    addLog(`Mengupdate status leads: '${item?.nama || id}' menjadi '${updatedFields.status || "Updated"}'`);
  };

  const deleteLead = (id: string) => {
    const item = leads.find((l) => l.id === id);
    setLeads((prev) => prev.filter((l) => l.id !== id));
    addLog(`Menghapus leads: '${item?.nama || id}'`);
  };

  // Banner CRUD
  const addBanner = (newBan: Omit<Banner, "id">) => {
    const id = "ban-" + Date.now();
    setBanners((prev) => [...prev, { ...newBan, id }]);
    addLog(`Menambahkan banner baru: '${newBan.title}'`);
  };

  const updateBanner = (id: string, updated: Partial<Banner>) => {
    setBanners((prev) => prev.map((b) => (b.id === id ? { ...b, ...updated } : b)));
    addLog(`Mengupdate pengaturan banner`);
  };

  const deleteBanner = (id: string) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
    addLog(`Menghapus banner`);
  };

  // Hero Web
  const updateHeroSettings = (updated: HeroSettings) => {
    setHeroSettings(updated);
    addLog(`Mengubah pengaturan Hero Website`);
  };

  // Testimonial CRUD
  const addTestimonial = (newTest: Omit<Testimonial, "id">) => {
    const id = "test-" + Date.now();
    setTestimonials((prev) => [ ...prev, { ...newTest, id }]);
    addLog(`Menambahkan testimoni baru dari: '${newTest.nama}'`);
  };

  const updateTestimonial = (id: string, updated: Partial<Testimonial>) => {
    setTestimonials((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
    );
    addLog(`Mengupdate testimoni`);
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    addLog(`Menghapus testimoni`);
  };

  // Articles CRUD
  const addArticle = (newArt: Omit<Article, "id" | "slug" | "tanggal">) => {
    const id = "art-" + Date.now();
    const slug = newArt.judul
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    const tanggal = new Date().toISOString().substring(0, 10);

    const fullArt: Article = {
      ...newArt,
      id,
      slug,
      tanggal
    };

    setArticles((prev) => [fullArt, ...prev]);
    addLog(`Menambahkan artikel baru: '${newArt.judul}'`);
  };

  const updateArticle = (id: string, updated: Partial<Article>) => {
    setArticles((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          const full = { ...a, ...updated };
          if (updated.judul) {
            full.slug = updated.judul
              .toLowerCase()
              .replace(/[^a-z0-9 ]/g, "")
              .trim()
              .replace(/\s+/g, "-");
          }
          return full;
        }
        return a;
      })
    );
    addLog(`Mengupdate artikel`);
  };

  const deleteArticle = (id: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
    addLog(`Menghapus artikel`);
  };

  // FAQ CRUD
  const addFaq = (newFaq: Omit<FAQItem, "id">) => {
    const id = "faq-" + Date.now();
    setFaqs((prev) => [...prev, { ...newFaq, id }]);
    addLog(`Menambahkan FAQ baru`);
  };

  const updateFaq = (id: string, updated: Partial<FAQItem>) => {
    setFaqs((prev) => prev.map((f) => (f.id === id ? { ...f, ...updated } : f)));
    addLog(`Mengupdate FAQ`);
  };

  const deleteFaq = (id: string) => {
    setFaqs((prev) => prev.filter((f) => f.id !== id));
    addLog(`Menghapus FAQ`);
  };

  // Gallery CRUD
  const addGalleryItem = (newG: Omit<GalleryItem, "id">) => {
    const id = "gal-" + Date.now();
    setGallery((prev) => [...prev, { ...newG, id }]);
    addLog(`Menambahkan item galeri baru: '${newG.title}'`);
  };

  const deleteGalleryItem = (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
    addLog(`Menghapus item galeri`);
  };

  // Setters for Settings
  const updateContactSettings = (updated: ContactSettings) => {
    setContactSettings(updated);
    addLog(`Mengupdate pengaturan kontak website`);
  };

  const updateSeoSettings = (updated: SeoSettings) => {
    setSeoSettings(updated);
    addLog(`Mengupdate pengaturan SEO website`);
  };

  const updateWebSettings = (updated: WebSettings) => {
    setWebSettings(updated);
    addLog(`Mengupdate desain dan setelan umum website`);
  };

  // Users CRUD
  const addUser = (newUser: Omit<AdminUser, "id" | "tanggalDibuat">) => {
    const id = "user-" + Date.now();
    const tanggalDibuat = new Date().toISOString().substring(0, 10);
    setUsers((prev) => [...prev, { ...newUser, id, tanggalDibuat }]);
    addLog(`Menambahkan pengguna admin baru: '${newUser.nama}' (${newUser.role})`);
  };

  const updateUser = (id: string, updated: Partial<AdminUser>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...updated } : u)));
    addLog(`Mengupdate data pengguna admin`);
  };

  const deleteUser = (id: string) => {
    const item = users.find((u) => u.id === id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    addLog(`Menghapus pengguna admin: '${item?.nama || id}'`);
  };

  // Backup Engine (Local Simulation)
  const triggerBackup = (type: "Manual" | "Otomatis") => {
    const timestamp = new Date().toISOString().replace(/[-:T]/g, "").substring(0, 14);
    const name = `rrproperty_db_backup_${timestamp}.json`;
    const newBackup: DatabaseBackup = {
      id: "bak-" + Date.now(),
      namaFile: name,
      tanggal: new Date().toISOString().replace("T", " ").substring(0, 16),
      ukuran: `${Math.floor(Math.random() * 50) + 400} KB`,
      tipe: type
    };
    setBackups((prev) => [newBackup, ...prev]);
    addLog(`Memicu backup database ${type.toLowerCase()} baru`);
  };

  const deleteBackup = (id: string) => {
    setBackups((prev) => prev.filter((b) => b.id !== id));
    addLog(`Menghapus file backup`);
  };

  const downloadDatabase = () => {
    const dbPayload = {
      properties,
      leads,
      banners,
      heroSettings,
      testimonials,
      articles,
      faqs,
      gallery,
      contactSettings,
      seoSettings,
      webSettings,
      users,
      visitorCount
    };

    const str = JSON.stringify(dbPayload, null, 2);
    const bytes = new Blob([str], { type: "application/json" });
    const url = URL.createObjectURL(bytes);
    const link = document.createElement("a");
    link.href = url;
    link.download = `rrproperty_full_database_export_${new Date().toISOString().substring(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addLog(`Mengunduh backup data mentah JSON database`);
  };

  const restoreDatabase = (backupData: string): boolean => {
    try {
      const parsed = JSON.parse(backupData);
      if (parsed.properties) setProperties(parsed.properties);
      if (parsed.leads) setLeads(parsed.leads);
      if (parsed.banners) setBanners(parsed.banners);
      if (parsed.heroSettings) setHeroSettings(parsed.heroSettings);
      if (parsed.testimonials) setTestimonials(parsed.testimonials);
      if (parsed.articles) setArticles(parsed.articles);
      if (parsed.faqs) setFaqs(parsed.faqs);
      if (parsed.gallery) setGallery(parsed.gallery);
      if (parsed.contactSettings) setContactSettings(parsed.contactSettings);
      if (parsed.seoSettings) setSeoSettings(parsed.seoSettings);
      if (parsed.webSettings) setWebSettings(parsed.webSettings);
      if (parsed.users) setUsers(parsed.users);
      if (parsed.visitorCount) setVisitorCount(parsed.visitorCount);

      addLog(`Mereset dan merestore database dari file cadangan`);
      return true;
    } catch (e) {
      return false;
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        logout,
        updatePassword,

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

        gallery,
        addGalleryItem,
        deleteGalleryItem,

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
        addLog,
        clearLogs,

        visitorCount,
        incrementVisitorCount
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
