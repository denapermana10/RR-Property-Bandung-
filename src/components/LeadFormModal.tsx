import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { X, MessageSquare, Check, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProperty?: string;
}

export const LeadFormModal: React.FC<LeadFormModalProps> = ({
  isOpen,
  onClose,
  preselectedProperty = ""
}) => {
  const { addLead, properties, contactSettings } = useApp();
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    nama: "",
    whatsapp: "",
    email: "",
    minatProperty: preselectedProperty,
    budget: "1 M - 2 Miliar",
    lokasi: "Bandung Utara",
    catatan: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.nama.trim()) newErrors.nama = "Nama wajib diisi";
    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = "Nomor WhatsApp wajib diisi";
    } else if (!/^[0-9+]{8,15}$/.test(formData.whatsapp.replace(/\s+/g, ""))) {
      newErrors.whatsapp = "Format nomor WhatsApp tidak valid (misal: 081324421411)";
    }
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Add lead to local storage via context
    addLead({
      nama: formData.nama,
      whatsapp: formData.whatsapp,
      email: formData.email,
      minatProperty: formData.minatProperty || "Konsultasi Umum",
      budget: formData.budget,
      lokasi: formData.lokasi,
      catatan: formData.catatan
    });

    setSuccess(true);

    // Auto trigger WhatsApp redirect after 1.5 seconds
    setTimeout(() => {
      const message = `Halo RR Property Bandung, saya ingin berkonsultasi mengenai properti.
Nama: ${formData.nama}
WhatsApp: ${formData.whatsapp}
Minat Unit: ${formData.minatProperty || "Konsultasi Umum"}
Budget: ${formData.budget}
Rencana Lokasi: ${formData.lokasi}
Catatan: ${formData.catatan || "-"}`;

      const encoded = encodeURIComponent(message);
      const waLink = `https://wa.me/62${contactSettings.whatsapp.replace(/^0/, "")}?text=${encoded}`;
      window.open(waLink, "_blank");

      // Reset & Close
      setFormData({
        nama: "",
        whatsapp: "",
        email: "",
        minatProperty: "",
        budget: "1 M - 2 Miliar",
        lokasi: "Bandung Utara",
        catatan: ""
      });
      setSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-2xl z-10"
          >
            {/* Top decorative gradient bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8">
              {success ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <motion.div
                    initial={{ scale: 0.5 }}
                    animate={{ scale: [1, 1.2, 1] }}
                    className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-400 mb-4"
                  >
                    <Check className="w-8 h-8" />
                  </motion.div>
                  <h3 className="text-xl font-bold tracking-tight text-white mb-2">
                    Leads Berhasil Terkirim!
                  </h3>
                  <p className="text-sm text-slate-400 max-w-xs mb-6">
                    Data Anda telah tercatat secara aman. Kami akan mengalihkan Anda langsung ke WhatsApp Konsultan kami...
                  </p>
                  <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
                    <Sparkles className="w-4 h-4 animate-spin" /> MENGALIHKAN...
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <span className="text-xs font-semibold tracking-wider text-emerald-400 uppercase font-mono">
                      LEAD GENERATION FORM
                    </span>
                    <h3 className="text-2xl font-semibold tracking-tight text-white mt-1">
                      Konsultasi Unit Premium
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Isi data di bawah ini untuk mendapatkan brosur lengkap, skema KPR, dan jadwal survei gratis.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Nama */}
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.nama}
                        onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                      {errors.nama && <p className="text-rose-500 text-xs mt-1">{errors.nama}</p>}
                    </div>

                    {/* WhatsApp */}
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Nomor WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        placeholder="Contoh: 081324421411"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                      {errors.whatsapp && <p className="text-rose-500 text-xs mt-1">{errors.whatsapp}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Email (Opsional)
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Contoh: budi@gmail.com"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                      {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {/* Minat Property */}
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1">
                          Minat Unit Properti
                        </label>
                        <select
                          value={formData.minatProperty}
                          onChange={(e) => setFormData({ ...formData, minatProperty: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        >
                          <option value="">-- Pilih Properti --</option>
                          <option value="Konsultasi Umum">Konsultasi Umum</option>
                          {properties.map((p) => (
                            <option key={p.id} value={p.nama}>
                              {p.nama}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Budget */}
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1">
                          Budget Estimasi
                        </label>
                        <select
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        >
                          <option value="Di bawah 1 Miliar">Di bawah 1 Miliar</option>
                          <option value="1 M - 2 Miliar">1 M - 2 Miliar</option>
                          <option value="2 M - 3 Miliar">2 M - 3 Miliar</option>
                          <option value="3 M - 5 Miliar">3 M - 5 Miliar</option>
                          <option value="Di atas 5 Miliar">Di atas 5 Miliar</option>
                        </select>
                      </div>
                    </div>

                    {/* Rencana Lokasi */}
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Rencana Lokasi Properti
                      </label>
                      <select
                        value={formData.lokasi}
                        onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      >
                        <option value="Bandung Utara (Dago, Setiabudi)">Bandung Utara (Dago, Setiabudi)</option>
                        <option value="Bandung Selatan (Buah Batu, Bandung Kidul)">Bandung Selatan (Buah Batu)</option>
                        <option value="Bandung Barat (Pasteur, Cimahi)">Bandung Barat (Pasteur, Cimahi)</option>
                        <option value="Bandung Timur (Antapani, Arcamanik)">Bandung Timur (Antapani, Arcamanik)</option>
                        <option value="Pusat Kota Bandung">Pusat Kota Bandung</option>
                      </select>
                    </div>

                    {/* Catatan Tambahan */}
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Catatan Khusus (misal: "Jadwal Survei Sabtu Pagi")
                      </label>
                      <textarea
                        value={formData.catatan}
                        onChange={(e) => setFormData({ ...formData, catatan: e.target.value })}
                        rows={2}
                        placeholder="Tuliskan pesan atau jadwal survei Anda di sini..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20 active:scale-[0.98] transition-all mt-6 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" /> Hubungi Marketing via WhatsApp
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
