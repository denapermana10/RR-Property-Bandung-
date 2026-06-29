import {
  Property,
  PropertyStatus,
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
  GalleryItem
} from "./types";

// High-quality premium property images from Unsplash
export const initialProperties: Property[] = [
  {
    id: "prop-1",
    nama: "The Hills Villa Dago Pakar",
    harga: 4250000000,
    lokasi: "Dago Pakar, Bandung Utara",
    luasTanah: 280,
    luasBangunan: 320,
    kamarTidur: 4,
    kamarMandi: 4,
    carport: 2,
    sertifikat: "SHM (Sertifikat Hak Milik)",
    deskripsi: "Villa mewah dengan view panorama kota Bandung 180 derajat di kawasan elit Dago Pakar. Udara sangat sejuk, keamanan 24 jam dengan sistem satu pintu, serta private balcony yang luas. Sangat cocok untuk hunian keluarga maupun investasi passive income.",
    googleMaps: "https://maps.google.com/?q=Dago+Pakar+Bandung",
    fasilitas: ["Private Balcony", "Smart Home System", "24 Hours Security", "Infinity Garden", "Water Heater"],
    thumbnail: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80"
    ],
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    metaTitle: "Villa Mewah Dago Pakar Bandung | RR Property Bandung",
    metaDescription: "Miliki villa premium dengan panorama kota di Dago Pakar Bandung. Lokasi sejuk, SHM, keamanan 24 jam.",
    slug: "villa-mewah-dago-pakar-bandung",
    developer: "Karya Makmur Land",
    kategori: "Rumah / Villa"
  },
  {
    id: "prop-2",
    nama: "Setiabudi Regency Premium Residence",
    harga: 3800000000,
    lokasi: "Setiabudi, Bandung Utara",
    luasTanah: 220,
    luasBangunan: 250,
    kamarTidur: 3,
    kamarMandi: 3,
    carport: 2,
    sertifikat: "SHM (Sertifikat Hak Milik)",
    deskripsi: "Rumah minimalis modern dengan sentuhan tropical luxury di daerah Setiabudi. Desain high ceiling untuk sirkulasi udara optimal dan pencahayaan alami yang sangat baik. Sangat dekat dengan universitas ternama dan tempat wisata Lembang.",
    googleMaps: "https://maps.google.com/?q=Setiabudi+Regency+Bandung",
    fasilitas: ["High Ceiling", "Solar Water Heater", "CCTV 24 Jam", "One Gate System", "Premium Marble Flooring"],
    thumbnail: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=800&q=80"
    ],
    video: "",
    metaTitle: "Rumah Modern Setiabudi Premium | RR Property Bandung",
    metaDescription: "Hunian modern tropis di Setiabudi Regency Bandung. Dekat kampus ternama, sirkulasi udara sejuk optimal.",
    slug: "rumah-modern-setiabudi-premium",
    developer: "Royal Dago Development",
    kategori: "Rumah / Villa"
  },
  {
    id: "prop-3",
    nama: "Ciumbuleuit Valley Forest View Condo",
    harga: 1650000000,
    lokasi: "Ciumbuleuit, Bandung",
    luasTanah: 0,
    luasBangunan: 68,
    kamarTidur: 2,
    kamarMandi: 1,
    carport: 1,
    sertifikat: "Strata Title (HGB)",
    deskripsi: "Apartemen tipe 2BR premium di kawasan premium Ciumbuleuit dengan pemandangan lembah hijau yang menenangkan jiwa. Dilengkapi fasilitas kolam renang air hangat, fitness center, dan akses langsung ke kafe ternama di Ciumbuleuit.",
    googleMaps: "https://maps.google.com/?q=Ciumbuleuit+Bandung",
    fasilitas: ["Heated Swimming Pool", "Gym Center", "Access Card", "Sky Lounge", "Fully Furnished"],
    thumbnail: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80"
    ],
    video: "",
    metaTitle: "Apartemen Premium Forest View Ciumbuleuit | RR Property",
    metaDescription: "Condominium 2BR premium di Ciumbuleuit Bandung. Keindahan alam hutan kota, fasilitas lengkap.",
    slug: "apartemen-premium-forest-view-ciumbuleuit",
    developer: "Green Forest Group",
    kategori: "Apartemen"
  },
  {
    id: "prop-4",
    nama: "Kavling Tanah Premium Buah Batu",
    harga: 2100000000,
    lokasi: "Buah Batu, Bandung Selatan",
    luasTanah: 300,
    luasBangunan: 0,
    kamarTidur: 0,
    kamarMandi: 0,
    carport: 0,
    sertifikat: "SHM (Sertifikat Hak Milik)",
    deskripsi: "Kavling tanah siap bangun berukuran 300m² di perumahan eksklusif dekat pintu tol Buah Batu. Akses jalan lebar 8 meter (paving block), lingkungan rapi dengan utilitas bawah tanah (underground cabling). Sangat bagus untuk dibangun hunian sendiri.",
    googleMaps: "https://maps.google.com/?q=Buah+Batu+Bandung",
    fasilitas: ["Underground Cable", "Akses Jalan Lebar", "Drainase Baik", "One Gate System Security"],
    thumbnail: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"
    ],
    video: "",
    metaTitle: "Kavling Tanah Siap Bangun Buah Batu | RR Property",
    metaDescription: "Tanah SHM strategis di Buah Batu Bandung. Dekat gerbang tol, utilitas bawah tanah, jalan lebar.",
    slug: "kavling-tanah-siap-bangun-buah-batu",
    developer: "Mekar Raya Estate",
    kategori: "Tanah"
  },
  {
    id: "prop-5",
    nama: "Modern Shophouse Ruko Pasteur Junction",
    harga: 4950000000,
    lokasi: "Pasteur, Bandung Barat",
    luasTanah: 120,
    luasBangunan: 320,
    kamarTidur: 0,
    kamarMandi: 3,
    carport: 4,
    sertifikat: "HGB (Hak Guna Bangunan)",
    deskripsi: "Ruko 3 lantai komersial premium tepat di jalan utama Pasteur Bandung, lokasi yang sangat padat dan ramai. Sangat cocok untuk kantor, klinik kecantikan, restoran waralaba, atau showroom. Parkir kendaraan bersama luas dan aman.",
    googleMaps: "https://maps.google.com/?q=Pasteur+Bandung",
    fasilitas: ["Parkir Luas", "Pinggir Jalan Utama", "Listrik 10600W", "PDAM", "24 Hour Security Surveillance"],
    thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
    ],
    video: "",
    metaTitle: "Ruko Pasteur Junction Komersial Strategis | RR Property",
    metaDescription: "Investasi ruko 3 lantai di Pasteur Bandung. Lokasi paling ramai, parkir luas, cocok untuk bisnis.",
    slug: "ruko-pasteur-junction-komersial-strategis",
    developer: "Artha Graha Land",
    kategori: "Ruko / Komersial"
  },
  {
    id: "prop-6",
    nama: "Royal Residence Pasteur Luxury Townhouse",
    harga: 2950000000,
    lokasi: "Pasteur, Bandung",
    luasTanah: 140,
    luasBangunan: 180,
    kamarTidur: 3,
    kamarMandi: 3,
    carport: 2,
    sertifikat: "SHM (Sertifikat Hak Milik)",
    deskripsi: "Townhouse mewah modern berdesain American Classic di pusat kota Bandung Barat, hanya 5 menit dari Tol Pasteur. Lingkungan sangat asri dengan fasilitas taman bermain anak, clubhouse, dan sistem pemantauan keamanan mutakhir.",
    googleMaps: "https://maps.google.com/?q=Pasteur+Bandung",
    fasilitas: ["Clubhouse", "Children Playground", "Double Carport", "Underground Electricity", "Auto Gate System"],
    thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
    ],
    video: "",
    metaTitle: "Royal Residence Pasteur Luxury Townhouse | RR Property",
    metaDescription: "Townhouse premium di Pasteur Bandung Barat. 5 menit ke gerbang tol, sistem cluster eksklusif.",
    slug: "royal-residence-pasteur-luxury-townhouse",
    developer: "Royal Dago Development",
    kategori: "Rumah / Villa"
  }
];

export const initialLeads: Lead[] = [
  {
    id: "lead-1",
    nama: "Andi Wijaya",
    whatsapp: "081234567890",
    email: "andi.wijaya@gmail.com",
    minatProperty: "The Hills Villa Dago Pakar",
    budget: "4 - 5 Miliar",
    lokasi: "Dago Pakar",
    sumberLeads: "Instagram Ads",
    catatan: "Bapak Andi tertarik survei lokasi hari Sabtu depan pukul 10:00 pagi. Ingin menanyakan cicilan KPR via Bank BCA.",
    marketingPic: "Siska Amelia",
    tanggal: "2026-06-28",
    status: LeadStatus.SURVEY
  },
  {
    id: "lead-2",
    nama: "Budi Santoso",
    whatsapp: "081398765432",
    email: "budi.santoso@yahoo.com",
    minatProperty: "Royal Residence Pasteur Luxury Townhouse",
    budget: "2.5 - 3 Miliar",
    lokasi: "Pasteur",
    sumberLeads: "TikTok Ads",
    catatan: "Tertarik unit pojok (Hook). Menunggu informasi diskon promo akhir bulan.",
    marketingPic: "Fandi Ahmad",
    tanggal: "2026-06-27",
    status: LeadStatus.HOT_PROSPECT
  },
  {
    id: "lead-3",
    nama: "Citra Kirana",
    whatsapp: "087755554321",
    email: "citra.k@outlook.com",
    minatProperty: "Ciumbuleuit Valley Forest View Condo",
    budget: "1.5 - 2 Miliar",
    lokasi: "Ciumbuleuit",
    sumberLeads: "Google Search",
    catatan: "Pembelian tunai bertahap. Sudah dikirimkan brosur pricelist lengkap via WA.",
    marketingPic: "Siska Amelia",
    tanggal: "2026-06-29",
    status: LeadStatus.NEW
  },
  {
    id: "lead-4",
    nama: "Dr. Herman Kusuma",
    whatsapp: "082144445555",
    email: "herman.k@klinik.id",
    minatProperty: "Modern Shophouse Ruko Pasteur Junction",
    budget: "4.5 - 5 Miliar",
    lokasi: "Pasteur",
    sumberLeads: "Facebook Ads",
    catatan: "Sudah melakukan pembayaran tanda jadi (Booking Fee) sebesar Rp 50jt untuk Ruko Blok A-3.",
    marketingPic: "Rian Hendra",
    tanggal: "2026-06-25",
    status: LeadStatus.CLOSING
  }
];

export const initialBanners: Banner[] = [
  {
    id: "ban-1",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    title: "Hunian Eksklusif Bandung Utara",
    subtitle: "Dapatkan ketenangan alam pegunungan dengan kenyamanan fasilitas modern premium",
    aktif: true,
    urutan: 1
  },
  {
    id: "ban-2",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80",
    title: "Investasi Ruko Strategis",
    subtitle: "Ruko Pasteur Junction, area komersial teramai di gerbang utama kota Bandung",
    aktif: true,
    urutan: 2
  }
];

export const initialHeroSettings: HeroSettings = {
  judul: "Temukan Property Impian Anda di Bandung Raya",
  subJudul: "Rumah, ruko, tanah, dan investasi properti terbaik di lokasi strategis dengan harga kompetitif bersama agen terpercaya Bandung.",
  background: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  buttonText: "Chat WhatsApp Sekarang",
  linkWhatsapp: "https://wa.me/6281324421411?text=Halo%20RR%20Property%20Bandung%2C%20saya%20tertarik%20dengan%20info%20properti%20Bandung."
};

export const initialTestimonials: Testimonial[] = [
  {
    id: "test-1",
    foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80",
    nama: "Reza Rahadian",
    profesi: "Pengusaha Retail Bandung",
    isiTestimoni: "Pelayanan sangat profesional dan transparan. Saya dibantu dari proses survei unit Dago sampai pengurusan sertifikat beres semua. RR Property Bandung adalah agen properti terbaik!",
    rating: 5
  },
  {
    id: "test-2",
    foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80",
    nama: "Amalia Putri",
    profesi: "Dokter Spesialis",
    isiTestimoni: "Beli ruko di Pasteur sangat dipermudah. Tim marketing ramah, cepat tanggap, dan mencarikan solusi KPR terbaik sampai disetujui bank. Terima kasih RR Property!",
    rating: 5
  },
  {
    id: "test-3",
    foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80",
    nama: "Hendra Wijaya",
    profesi: "Investor Real Estate",
    isiTestimoni: "Sangat direkomendasikan untuk para investor. Analisis lokasi yang diberikan akurat, harga unit bersaing, dan legalitasnya dijamin 100% aman.",
    rating: 5
  }
];

export const initialArticles: Article[] = [
  {
    id: "art-1",
    judul: "Panduan Membeli Rumah Pertama di Bandung Tahun 2026",
    slug: "panduan-membeli-rumah-pertama-di-bandung-tahun-2026",
    konten: "Membeli rumah pertama adalah tonggak penting dalam hidup. Di tahun 2026 ini, pasar properti Bandung Raya berkembang pesat terutama di area Bandung Utara dan Bandung Timur. Beberapa faktor krusial yang perlu diperhatikan diantaranya adalah lokasi strategis dekat akses tol, kelayakan KPR perbankan, serta reputasi developer pengembang properti.",
    kategori: "Tips Properti",
    tags: ["KPR", "Rumah Pertama", "Bandung Utara"],
    featuredImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
    status: "Publish",
    tanggal: "2026-06-20",
    metaTitle: "Tips Beli Rumah Pertama Bandung 2026 | RR Property",
    metaDescription: "Dapatkan tips lengkap cara membeli rumah pertama dengan skema KPR murah dan lokasi strategis di Bandung Raya."
  },
  {
    id: "art-2",
    judul: "Mengapa Kawasan Dago Pakar Selalu Menjadi Primadona Properti",
    slug: "mengapa-kawasan-dago-pakar-selalu-menjadi-primadona-properti",
    konten: "Dago Pakar terkenal dengan pemandangan pegunungan yang asri dan udara sejuk pegunungan yang khas. Hal inilah yang menjadikannya sebagai destinasi hunian prestisius nomor satu di Bandung Raya. Nilai investasi properti di area ini terus merangkak naik rata-rata 12% hingga 15% setiap tahunnya, menjadikannya pilihan ideal bagi kalangan high-net-worth.",
    kategori: "Investasi",
    tags: ["Dago", "Luxury Villa", "Capital Gain"],
    featuredImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    status: "Publish",
    tanggal: "2026-06-25",
    metaTitle: "Investasi Villa Dago Pakar Bandung Untung Besar | RR Property",
    metaDescription: "Analisis potensi pasar properti daerah Dago Pakar Bandung. Mengapa harga properti di kawasan ini selalu naik tajam."
  }
];

export const initialFAQ: FAQItem[] = [
  {
    id: "faq-1",
    pertanyaan: "Apakah harga properti yang tertera sudah termasuk PPN dan biaya surat-surat?",
    jawaban: "Sebagian besar harga unit properti bersifat negotiable dan bervariasi. Beberapa unit baru sudah termasuk PPN 11%, BPHTB, AJB dan Balik Nama, sedangkan untuk properti secondary umumnya biaya pajak dibayar masing-masing pihak sesuai aturan pemerintah. Tim kami akan mendampingi Anda merinci seluruh estimasi biaya transaksi agar transparan."
  },
  {
    id: "faq-2",
    pertanyaan: "Bagaimana proses pengajuan KPR lewat RR Property Bandung?",
    jawaban: "Sangat mudah! Kami bekerja sama dengan lebih dari 8 bank nasional terkemuka (BCA, Mandiri, BNI, BTN, Maybank, dll). Anda hanya perlu menyiapkan dokumen pribadi (KTP, NPWP, Slip Gaji/Rekening Koran), dan tim marketing kami yang akan mengurus seluruh proses berkas pengajuan KPR Anda hingga akad kredit selesai."
  },
  {
    id: "faq-3",
    pertanyaan: "Apakah legalitas properti di RR Property Bandung terjamin aman?",
    jawaban: "Keamanan legalitas adalah prioritas utama kami. Seluruh listing properti yang dipublikasikan di RR Property Bandung telah melewati proses verifikasi ketat mulai dari kecocokan sertifikat (SHM/HGB), bebas sengketa, kelengkapan PBG/IMB, serta keaslian dokumen di kantor BPN terkait sebelum dipasarkan."
  }
];

export const defaultContactSettings: ContactSettings = {
  whatsapp: "081324421411",
  alamatKantor: "Jl. Dr. Djunjunan (Pasteur) No. 126, Sukajadi, Kota Bandung, Jawa Barat 40162",
  email: "info@rrpropertybandung.com",
  googleMaps: "https://maps.google.com/?q=Pasteur+Bandung",
  jamOperasional: "Senin - Minggu: 08:00 - 20:00 WIB",
  instagram: "https://instagram.com/rrpropertybandung",
  facebook: "https://facebook.com/rrpropertybandung",
  tiktok: "https://tiktok.com/@rrpropertybandung",
  youtube: "https://youtube.com/c/rrpropertybandung"
};

export const defaultSeoSettings: SeoSettings = {
  metaTitle: "RR Property Bandung | Cari Rumah, Villa, & Ruko Terbaik di Bandung Raya",
  metaDescription: "Cari & miliki properti idaman Anda di Bandung Raya. Rumah modern, villa sejuk Dago Pakar, ruko komersial strategis. Layanan KPR dibantu tuntas, terpercaya, dan aman.",
  keywords: "properti bandung, rumah dijual bandung, villa dago pakar, tanah buah batu, ruko pasteur, beli rumah bandung, agen properti bandung, kpr bandung",
  openGraphImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=630",
  schemaProperty: `{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "RR Property Bandung",
  "url": "https://rrpropertybandung.com",
  "logo": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=200",
  "telephone": "+6281324421411",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Dr. Djunjunan No. 126",
    "addressLocality": "Bandung",
    "addressRegion": "Jawa Barat",
    "postalCode": "40162",
    "addressCountry": "ID"
  }
}`,
  sitemapXml: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://rrpropertybandung.com/</loc>
    <lastmod>2026-06-29</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`,
  robotsTxt: `User-agent: *
Allow: /
Disallow: /admin
Sitemap: https://rrpropertybandung.com/sitemap.xml`,
  googleAnalytics: "UA-XXXXXXXXX-X",
  googleSearchConsole: "google-site-verification=XXXXXXXXXXXX",
  metaPixelFacebook: "fb-pixel-id-1234567890",
  tiktokPixel: "tiktok-pixel-id-0987654321"
};

export const defaultWebSettings: WebSettings = {
  logoText: "RR Property Bandung",
  favicon: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=32&h=32",
  namaWebsite: "RRPropertyBandung.com",
  slogan: "Property se-Bandung Raya",
  primaryColor: "emerald-600",
  secondaryColor: "slate-900",
  footerText: "RR Property Bandung adalah agen properti independen terpercaya yang berkomitmen memberikan solusi hunian dan sarana komersial berkualitas tinggi dengan legalitas terjamin di seluruh Bandung Raya.",
  copyright: "© 2026 RRPropertyBandung.com. All Rights Reserved. Created with premium design."
};

export const initialUsers: AdminUser[] = [
  {
    id: "user-1",
    nama: "Dena Permana",
    email: "denapermana151690@gmail.com",
    role: "Super Admin" as any,
    aktif: true,
    tanggalDibuat: "2026-01-15"
  },
  {
    id: "user-2",
    nama: "Siska Amelia",
    email: "siska.amelia@rrproperty.com",
    role: "Admin Marketing" as any,
    aktif: true,
    tanggalDibuat: "2026-03-10"
  },
  {
    id: "user-3",
    nama: "Rizky Editor",
    email: "rizky.editor@gmail.com",
    role: "Editor" as any,
    aktif: true,
    tanggalDibuat: "2026-05-22"
  }
];

export const initialActivityLogs: ActivityLog[] = [
  {
    id: "log-1",
    userEmail: "denapermana151690@gmail.com",
    userNama: "Dena Permana",
    role: "Super Admin",
    aktivitas: "Melakukan backup database bulanan secara manual",
    tanggal: "2026-06-29 08:00"
  },
  {
    id: "log-2",
    userEmail: "siska.amelia@rrproperty.com",
    userNama: "Siska Amelia",
    role: "Admin Marketing",
    aktivitas: "Mengubah status Lead 'Andi Wijaya' menjadi 'Survey'",
    tanggal: "2026-06-28 14:35"
  },
  {
    id: "log-3",
    userEmail: "rizky.editor@gmail.com",
    userNama: "Rizky Editor",
    role: "Editor",
    aktivitas: "Memublikasikan artikel baru: 'Mengapa Kawasan Dago Pakar Selalu Menjadi Primadona Properti'",
    tanggal: "2026-06-25 11:20"
  },
  {
    id: "log-4",
    userEmail: "denapermana151690@gmail.com",
    userNama: "Dena Permana",
    role: "Super Admin",
    aktivitas: "Menambahkan unit properti baru: 'Royal Residence Pasteur Luxury Townhouse'",
    tanggal: "2026-06-24 16:40"
  }
];

export const initialBackups: DatabaseBackup[] = [
  {
    id: "bak-1",
    namaFile: "rrproperty_db_backup_20260629_0800.json",
    tanggal: "2026-06-29 08:00",
    ukuran: "428 KB",
    tipe: "Manual"
  },
  {
    id: "bak-2",
    namaFile: "rrproperty_db_backup_20260628_0000.json",
    tanggal: "2026-06-28 00:00",
    ukuran: "422 KB",
    tipe: "Otomatis"
  },
  {
    id: "bak-3",
    namaFile: "rrproperty_db_backup_20260627_0000.json",
    tanggal: "2026-06-27 00:00",
    ukuran: "419 KB",
    tipe: "Otomatis"
  }
];

export const initialGallery: GalleryItem[] = [
  {
    id: "gal-1",
    type: "foto",
    url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    kategori: "Dago Pakar",
    title: "Dago Pakar View"
  },
  {
    id: "gal-2",
    type: "foto",
    url: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    kategori: "Setiabudi",
    title: "Setiabudi Regency"
  },
  {
    id: "gal-3",
    type: "foto",
    url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
    kategori: "Ciumbuleuit",
    title: "Ciumbuleuit Valley View"
  },
  {
    id: "gal-4",
    type: "foto",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    kategori: "Pasteur",
    title: "Pasteur Residence Interior"
  }
];
