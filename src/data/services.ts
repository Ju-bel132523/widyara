import { DemoSlug } from "../App";
import { Lang } from "./i18n";

export interface ServiceItem {
  slug: DemoSlug;
  demoPath: string;
  badge: Record<Lang, string>;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  features: Record<Lang, string[]>;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "kasir-pos",
    demoPath: "/demo/kasir-pos",
    badge: { id: "Demo Aktif + D1", en: "Live Demo + D1" },
    title: { id: "Aplikasi Kasir POS", en: "Point of Sale (POS)" },
    summary: {
      id: "Kasir toko, kafe, dan UMKM dengan pemotongan stok otomatis dan riwayat transaksi di database D1.",
      en: "Retail and cafe cashier system with automatic stock deduction and transaction history in D1.",
    },
    features: {
      id: ["Login demo (demo / demo)", "Keranjang & metode bayar", "Update stok otomatis"],
      en: ["Demo login (demo / demo)", "Cart & payment methods", "Automatic stock update"],
    },
  },
  {
    slug: "website",
    demoPath: "/demo/website",
    badge: { id: "Demo Interaktif", en: "Interactive Demo" },
    title: { id: "Web Development", en: "Web Development" },
    summary: {
      id: "Website profil perusahaan dan katalog produk cepat, responsif, dan siap SEO untuk pasar lokal maupun global.",
      en: "Fast, responsive company profile and product catalog websites built for local and global markets.",
    },
    features: {
      id: ["Arsitektur multipage cepat", "Dukungan multi-bahasa", "Siap integrasi API & formulir"],
      en: ["Fast multipage architecture", "Multi-language support", "API & form ready"],
    },
  },
  {
    slug: "landing-page",
    demoPath: "/demo/landing-page",
    badge: { id: "Demo Interaktif", en: "Interactive Demo" },
    title: { id: "Landing Page", en: "Landing Page" },
    summary: {
      id: "Halaman kampanye dan promosi terfokus konversi dengan alur CTA jelas dan pelacakan prospek.",
      en: "Conversion-focused campaign and launch landing pages with clear CTAs and lead capture.",
    },
    features: {
      id: ["Struktur fokus konversi", "Estimasi & kalkulator paket", "Terhubung ke WhatsApp & D1"],
      en: ["Conversion-first layout", "Interactive package estimator", "WhatsApp & D1 connected"],
    },
  },
  {
    slug: "chatbot-cs",
    demoPath: "/demo/chatbot-cs",
    badge: { id: "Demo Interaktif", en: "Interactive Demo" },
    title: { id: "AI Chatbot Customer Service", en: "AI Customer Service Chatbot" },
    summary: {
      id: "Asisten chat otomatis untuk menjawab pertanyaan umum, jadwal layanan, dan panduan pelanggan 24/7.",
      en: "Automated chat assistant answering FAQs, schedules, and customer guides 24/7.",
    },
    features: {
      id: ["Simulasi tanya-jawab instan", "Respons bilingual ID / EN", "Handover ke WhatsApp admin"],
      en: ["Instant Q&A simulation", "Bilingual ID / EN replies", "Handover to WhatsApp"],
    },
  },
  {
    slug: "chatbot-leads",
    demoPath: "/demo/chatbot-leads",
    badge: { id: "Demo Interaktif", en: "Interactive Demo" },
    title: { id: "AI Chatbot Pencari Leads", en: "AI Lead Generation Chatbot" },
    summary: {
      id: "Alur percakapan terarah untuk menyaring kebutuhan calon klien dan menyimpan kontak ke database.",
      en: "Guided chat flow that qualifies prospects and captures contact details into the database.",
    },
    features: {
      id: ["Kualifikasi kebutuhan klien", "Simpan lead ke D1", "Rekomendasi layanan otomatis"],
      en: ["Need qualification flow", "Save leads to D1", "Smart service matching"],
    },
  },
  {
    slug: "klinik",
    demoPath: "/demo/klinik",
        badge: { id: "Demo Interaktif", en: "Interactive Demo" },
    title: { id: "Sistem Manajemen Klinik", en: "Clinic Management System" },
    summary: {
      id: "Kelola antrean pasien, poli, dan status pemeriksaan klinik secara terstruktur di cloud.",
      en: "Manage patient queues, polyclinics, and visit statuses cleanly on the cloud.",
    },
    features: {
      id: ["Daftar antrean poli", "Update status pasien", "Nomor antrean otomatis"],
            en: ["Polyclinic queue list", "Patient status updates", "Automatic queue numbers"],
    },
  },
  {
    slug: "hris",
    demoPath: "/demo/hris",
    badge: { id: "Demo Interaktif", en: "Interactive Demo" },
    title: { id: "HRIS", en: "HRIS" },
    summary: {
      id: "Pantau data karyawan, status kehadiran, dan pengajuan cuti tim dalam satu tampilan ringkas.",
      en: "Track employee records, attendance status, and leave requests in one clear view.",
    },
    features: {
      id: ["Direktori & status tim", "Simulasi absensi & cuti", "Ringkasan divisi"],
      en: ["Team directory & status", "Attendance & leave preview", "Department summary"],
    },
  },
  {
    slug: "erp",
    demoPath: "/demo/erp",
    badge: { id: "Demo Interaktif", en: "Interactive Demo" },
    title: { id: "Mini ERP Operasional", en: "Operational Mini ERP" },
    summary: {
      id: "Gudang & sparepart, perawatan aset, serta keuangan & HR dalam satu sistem yang disesuaikan dengan alur kerja usaha Anda.",
      en: "Warehouse & spare parts, asset maintenance, and finance & HR in one system tailored to your workflow.",
    },
    features: {
      id: ["Stok & PO barang", "Rekap HM & jadwal servis", "Cash request, piutang, absensi"],
      en: ["Stock & purchase orders", "Hour meter & service schedule", "Cash requests, receivables, attendance"],
    },
  },
];
