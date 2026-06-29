export enum PropertyStatus {
  DIJUAL = "Dijual",
  SOLD_OUT = "Sold Out",
  BOOKING = "Booking",
  PROMO = "Promo"
}

export interface Property {
  id: string;
  nama: string;
  harga: number;
  lokasi: string;
  luasTanah: number;
  luasBangunan: number;
  kamarTidur: number;
  kamarMandi: number;
  carport: number;
  sertifikat: string;
  deskripsi: string;
  googleMaps: string;
  fasilitas: string[];
  thumbnail: string;
  gallery: string[];
  video?: string;
  metaTitle: string;
  metaDescription: string;
  slug: string;
  developer?: string;
  kategori?: string;
}

export enum LeadStatus {
  NEW = "New",
  FOLLOW_UP = "Follow Up",
  HOT_PROSPECT = "Hot Prospect",
  SURVEY = "Survey",
  BOOKING = "Booking",
  CLOSING = "Closing",
  CANCEL = "Cancel"
}

export interface Lead {
  id: string;
  nama: string;
  whatsapp: string;
  email: string;
  minatProperty: string; // ID or name of property
  budget: string;
  lokasi: string;
  sumberLeads: string;
  catatan: string;
  marketingPic: string;
  tanggal: string;
  status: LeadStatus;
}

export interface Banner {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  aktif: boolean;
  urutan: number;
}

export interface HeroSettings {
  judul: string;
  subJudul: string;
  background: string;
  buttonText: string;
  linkWhatsapp: string;
}

export interface Article {
  id: string;
  judul: string;
  slug: string;
  konten: string;
  kategori: string;
  tags: string[];
  featuredImage: string;
  status: "Publish" | "Draft";
  tanggal: string;
  metaTitle: string;
  metaDescription: string;
}

export interface Testimonial {
  id: string;
  foto: string;
  nama: string;
  profesi: string;
  isiTestimoni: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  type: "foto" | "video";
  url: string;
  kategori: string;
  title: string;
}

export interface FAQItem {
  id: string;
  pertanyaan: string;
  jawaban: string;
}

export interface ContactSettings {
  whatsapp: string;
  alamatKantor: string;
  email: string;
  googleMaps: string;
  jamOperasional: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  youtube: string;
}

export interface SeoSettings {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  openGraphImage: string;
  schemaProperty: string;
  sitemapXml: string;
  robotsTxt: string;
  googleAnalytics: string;
  googleSearchConsole: string;
  metaPixelFacebook: string;
  tiktokPixel: string;
}

export interface WebSettings {
  logoText: string;
  favicon: string;
  namaWebsite: string;
  slogan: string;
  primaryColor: string; // Tailwind tint or hex code
  secondaryColor: string;
  footerText: string;
  copyright: string;
}

export enum UserRole {
  SUPER_ADMIN = "Super Admin",
  ADMIN_MARKETING = "Admin Marketing",
  EDITOR = "Editor"
}

export interface AdminUser {
  id: string;
  nama: string;
  email: string;
  role: UserRole;
  aktif: boolean;
  tanggalDibuat: string;
}

export interface ActivityLog {
  id: string;
  userEmail: string;
  userNama: string;
  role: string;
  aktivitas: string;
  tanggal: string;
}

export interface DatabaseBackup {
  id: string;
  namaFile: string;
  tanggal: string;
  ukuran: string;
  tipe: "Manual" | "Otomatis";
}
