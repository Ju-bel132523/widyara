import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";
import posImage from "../Assets/Services/kasir-pos.png";
import websiteImage from "../Assets/Services/web.png";
import landingImage from "../Assets/Services/landing-page.png";
import chatbotCSImage from "../Assets/Services/ai-chatbot.png";
import chatbotLeadsImage from "../Assets/Services/ai-leads.png";
import clinicImage from "../Assets/Services/klinik.png";
import hrisImage from "../Assets/Services/hris.png";
import erpImage from "../Assets/Services/mini-erp.png";

interface ServicesPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

interface ServiceItem {
  titleId: string;
  titleEn: string;
  image: string;
  tagId: string;
  tagEn: string;
  descId: string;
  descEn: string;
  pointsId: string[];
  pointsEn: string[];
}

const SERVICES: ServiceItem[] = [
  {
    titleId: "Aplikasi Kasir POS",
    titleEn: "POS Cashier System",
    image: posImage,
    tagId: "Retail & UMKM",
    tagEn: "Retail & SME",
    descId: "Kasir toko, kafe, dan UMKM dengan pemotongan stok otomatis dan riwayat transaksi di database D1.",
    descEn: "Cashier workflow for retail and cafes with automatic stock deduction and D1 transaction logs.",
    pointsId: ["Login operator kasir", "Keranjang & metode bayar", "Update stok otomatis"],
    pointsEn: ["Cashier operator login", "Cart & payment methods", "Automatic stock updates"],
  },
  {
    titleId: "Web Development",
    titleEn: "Web Development",
    image: websiteImage,
    tagId: "Multipage",
    tagEn: "Multipage",
    descId: "Website profil perusahaan dan katalog produk cepat, responsif, dan siap SEO untuk pasar lokal maupun global.",
    descEn: "Fast, responsive company profiles and product catalogs built for local and global audiences.",
    pointsId: ["Arsitektur multipage cepat", "Dukungan multi-bahasa", "Siap integrasi API & formulir"],
    pointsEn: ["Fast multipage architecture", "Bilingual support", "API & form ready"],
  },
  {
    titleId: "Landing Page",
    titleEn: "Landing Page",
    image: websiteImage,
    tagId: "Konversi",
    tagEn: "Conversion",
    descId: "Halaman kampanye dan promosi terfokus konversi dengan alur CTA jelas dan pelacakan prospek.",
    descEn: "Campaign and promo pages focused on conversion with clear CTAs and lead capture.",
    pointsId: ["Struktur fokus konversi", "Simulasi paket / penawaran", "Terhubung ke WhatsApp & D1"],
    pointsEn: ["Conversion-focused flow", "Interactive tier estimator", "Connected to WhatsApp & D1"],
  },
  {
    titleId: "AI Chatbot Customer Service",
    titleEn: "AI Customer Service Chatbot",
    image: chatbotCSImage,
    tagId: "Asisten 24/7",
    tagEn: "24/7 Assistant",
    descId: "Asisten chat otomatis untuk menjawab pertanyaan umum, jadwal layanan, dan panduan pelanggan 24/7.",
    descEn: "Automated chat assistant for common inquiries, service schedules, and customer guidance 24/7.",
    pointsId: ["Simulasi tanya-jawab instan", "Respons bilingual ID / EN", "Handover ke WhatsApp admin"],
    pointsEn: ["Instant Q&A simulation", "Bilingual ID / EN replies", "WhatsApp admin handover"],
  },
  {
    titleId: "AI Chatbot Pencari Leads",
    titleEn: "AI Lead Generation Chatbot",
    image: chatbotLeadsImage,
    tagId: "Kualifikasi Prospek",
    tagEn: "Lead Qualification",
    descId: "Alur percakapan terarah untuk menyaring kebutuhan calon klien dan menyimpan kontak ke database.",
    descEn: "Guided chat flow to qualify prospect needs and save leads directly to the database.",
    pointsId: ["Kualifikasi kebutuhan klien", "Simpan lead ke D1", "Rekomendasi layanan otomatis"],
    pointsEn: ["Prospect need qualification", "Save leads to D1", "Automatic service fit"],
  },
  {
    titleId: "Sistem Manajemen Klinik",
    titleEn: "Clinic Management System",
    image: clinicImage,
    tagId: "Operasional Medis",
    tagEn: "Clinic Operations",
    descId: "Kelola antrean pasien, poli, dan status pemeriksaan klinik secara terstruktur di cloud.",
    descEn: "Manage patient queues, polyclinics, and visit statuses in a structured cloud workflow.",
    pointsId: ["Daftar antrean poli", "Update status pasien", "Tersimpan di database D1"],
    pointsEn: ["Polyclinic queue list", "Patient status updates", "Backed by D1 database"],
  },
  {
    titleId: "HRIS",
    titleEn: "HRIS",
    image: hrisImage,
    tagId: "SDM & Kehadiran",
    tagEn: "People & Attendance",
    descId: "Pantau data karyawan, status kehadiran, dan alur tim dalam satu tampilan ringkas.",
    descEn: "Track employee records, attendance status, and team updates in one clean view.",
    pointsId: ["Direktori karyawan", "Status hadir / WFH / cuti", "Siap pengembangan modul lanjutan"],
    pointsEn: ["Employee directory", "Present / WFH / leave status", "Ready for module expansion"],
  },
  {
    titleId: "Mini ERP Operasional",
    titleEn: "Operational Mini ERP",
    image: erpImage,
    tagId: "Operasional Terpadu",
    tagEn: "Integrated Operations",
    descId: "Gudang & sparepart, perawatan aset, serta keuangan & HR dalam satu sistem yang disesuaikan dengan alur kerja usaha Anda.",
    descEn: "Warehouse & spare parts, asset maintenance, and finance & HR in one system tailored to your workflow.",
    pointsId: ["Stok, PO & invoice barang", "Rekap HM, servis & job pending", "Cash request, piutang/hutang, absensi"],
    pointsEn: ["Stock, POs & invoices", "Hour meter, service & pending jobs", "Cash requests, receivables/payables, attendance"],
  },
];

export function ServicesPage({ lang, onNavigate }: ServicesPageProps) {
  const copy = {
    id: {
      badge: "Katalog Layanan",
      title: "Layanan Digital & Sistem Operasional",
      subtitle:
        "Setiap layanan dapat disesuaikan dengan alur kerja bisnis Anda. Pilih paket atau hubungi kami untuk diskusi kebutuhan.",
      ctaPackage: "Tanya Paket",
    },
    en: {
      badge: "Service Catalog",
      title: "Digital & Operational Systems",
      subtitle:
        "Every service can be tailored to your business workflow. Request a package or contact us to discuss your needs.",
      ctaPackage: "Ask About Package",
    },
  }[lang];

  
  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-border bg-card p-7 sm:p-9">
        <span className="inline-flex rounded-sm border border-accent/30 bg-mist-blue px-3.5 py-1 text-xs font-medium text-accent font-mono uppercase">
          {copy.badge}
        </span>
        <h1 className="mt-4 text-[25px] leading-[30px] font-bold text-foreground sm:text-[40px] sm:leading-[48px]">
          {copy.title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {copy.subtitle}
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {SERVICES.map((item) => {
          const title = lang === "id" ? item.titleId : item.titleEn;
          const tag = lang === "id" ? item.tagId : item.tagEn;
          const desc = lang === "id" ? item.descId : item.descEn;
          const points = lang === "id" ? item.pointsId : item.pointsEn;

          return (
            <article
              key={item.titleEn}
              data-reveal
              className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 transition duration-300"
            >
              <div>
                <img
                  src={item.image}
                  alt={title}
                  loading="lazy"
                  className="mb-5 w-full rounded-lg object-contain"
                />

                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-sm bg-muted px-3 py-1 text-xs font-medium text-foreground/90 font-mono">
                    {tag}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-bold text-foreground">
                  {title}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {desc}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs font-medium text-foreground/90">
                  {points.map((pt) => (
                    <li key={pt} className="rounded-lg bg-muted px-3 py-1.5">
                      • {pt}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate("contact", null)}
                  className="w-full rounded-sm bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-accent/85"
                >
                  {copy.ctaPackage}
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
