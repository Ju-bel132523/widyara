import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";

interface HomePageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

const SHOWCASE_SERVICES = [
  {
    slug: "kasir-pos" as DemoSlug,
    tone: "accent" as "accent" | "amber",
    tagId: "Kasir & Stok",
    tagEn: "POS & Inventory",
    titleId: "Aplikasi Kasir POS",
    titleEn: "POS Cashier System",
    hookId: "Catat transaksi cepat, potong stok otomatis, dan pantau omzet tanpa rekap manual di akhir hari.",
    hookEn: "Record fast checkouts, deduct stock automatically, and track sales without end-of-day spreadsheet chaos.",
  },
  {
    slug: "hris" as DemoSlug,
    tone: "accent" as "accent" | "amber",
    tagId: "Kehadiran & SDM",
    tagEn: "People & Attendance",
    titleId: "HRIS & Absensi Tim",
    titleEn: "HRIS & Team Attendance",
    hookId: "Rapikan data karyawan, status hadir/WFH/cuti, dan catatan operasional tim dalam satu sistem terpusat.",
    hookEn: "Centralize employee profiles, present/WFH/leave status, and team records in one clear workspace.",
  },
  {
    slug: "klinik" as DemoSlug,
    tone: "amber" as "accent" | "amber",
    tagId: "Antrean & Layanan",
    tagEn: "Queues & Care",
    titleId: "Sistem Manajemen Klinik",
    titleEn: "Clinic Management System",
    hookId: "Atur antrean pasien per poli dan status pemeriksaan agar alur layanan klinik lebih tertib dan cepat.",
    hookEn: "Organize polyclinic queues and patient visit stages so front-desk and care flows stay smooth.",
  },
  {
    slug: "website" as DemoSlug,
    tone: "accent" as "accent" | "amber",
    tagId: "Etalase & Konversi",
    tagEn: "Storefront & Conversion",
    titleId: "Website & Landing Page",
    titleEn: "Websites & Landing Pages",
    hookId: "Hadirkan profil usaha dan halaman penawaran yang jelas, cepat diakses, dan siap mengubah pengunjung jadi prospek.",
    hookEn: "Launch crisp company profiles and focused landing pages built for speed and clear conversion.",
  },
  {
    slug: "chatbot-cs" as DemoSlug,
    tone: "amber" as "accent" | "amber",
    tagId: "Respons & Prospek",
    tagEn: "Support & Leads",
    titleId: "AI Chatbot CS & Pencari Leads",
    titleEn: "AI CS & Lead Chatbots",
    hookId: "Jawab pertanyaan umum pelanggan lebih cepat dan saring kebutuhan calon klien otomatis sebelum masuk ke tim Anda.",
    hookEn: "Answer routine customer questions fast and qualify incoming leads before they reach your inbox.",
  },
  {
    slug: "erp" as DemoSlug,
    tone: "accent" as "accent" | "amber",
    tagId: "Operasional Terpadu",
    tagEn: "Integrated Operations",
    titleId: "Mini ERP Operasional",
    titleEn: "Operational Mini ERP",
    hookId: "Gudang & sparepart, perawatan aset, serta keuangan & HR dalam satu sistem yang pas dengan alur kerja Anda.",
    hookEn: "Warehouse, asset maintenance, and finance & HR in one system shaped around your workflow.",
  },
];

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const copy = {
    id: {
      badge: "[00] ARSITEKTUR SISTEM BISNIS",
      heroTitle: "Operasional bisnis lebih tertib tanpa sistem yang bikin tim kewalahan.",
      heroDesc:
        "Widyara membangun website, landing page, AI chatbot, kasir POS, sistem klinik, dan HRIS yang ringan, terstruktur, dan disesuaikan dengan alur kerja nyata usaha Anda.",
      ctaPrimary: "Jelajahi Layanan →",
      ctaSecondary: "Diskusi via Email",
      modules: [
        { label: "MODUL 01", title: "Kasir POS & Stok", sub: "Kopi Susu Aren (2×) · Croissant (1×)", k: "TOTAL", v: "Rp68.000" },
        { label: "MODUL 02", title: "AI Chatbot CS", sub: "\"Jam buka hari ini?\"", k: "AUTO-REPLY: 08.00–21.00 WIB", v: "" },
        { label: "MODUL 03", title: "Antrean Klinik", sub: "Poli Umum & Status Pemeriksaan", k: "NOMOR AKTIF", v: "A-003" },
        { label: "MODUL 04", title: "HRIS & Absensi", sub: "Hadir, WFH, dan Cuti Terpusat", k: "TIM HADIR", v: "24 / 25" },
      ],
      highlights: [
        { tag: "01 — ALUR KERJA", title: "Fokus Alur Kerja Nyata", desc: "Dirancang untuk kasir, administrasi, antrean layanan, dan penangkapan prospek—bukan sekadar tampilan kosong." },
        { tag: "02 — PERFORMA", title: "Cepat & Ringan di Cloud", desc: "Berjalan di infrastruktur edge modern dengan database terstruktur agar responsif di desktop maupun mobile." },
        { tag: "03 — DWIBAHASA", title: "Siap Dwibahasa (ID | EN)", desc: "Mendukung kebutuhan operasional lokal maupun komunikasi dengan klien atau mitra internasional." },
      ],
      catalogTag: "KATALOG SISTEM",
      catalogTitle: "Etalase Layanan Utama",
      viewAll: "LIHAT DETAIL LAYANAN →",
      ctaTitle: "Punya alur kerja atau kebutuhan sistem yang ingin dirapikan?",
      ctaDesc:
        "Ceritakan kondisi operasional Anda saat ini lewat halaman kontak atau kirim email langsung—kami bantu petakan solusi yang paling pas.",
      ctaBtn: "Kirim Pesan / Email",
    },
    en: {
      badge: "[00] BUSINESS SYSTEMS ARCHITECTURE",
      heroTitle: "Cleaner business operations without heavy software slowing your team down.",
      heroDesc:
        "Widyara builds websites, landing pages, AI chatbots, POS, clinic workflows, and HRIS tailored to how your business actually runs.",
      ctaPrimary: "Explore Services →",
      ctaSecondary: "Reach Out by Email",
      modules: [
        { label: "MODULE 01", title: "POS & Inventory", sub: "Palm Sugar Latte (2×) · Croissant (1×)", k: "TOTAL", v: "Rp68.000" },
        { label: "MODULE 02", title: "AI Chatbot CS", sub: "\"What are your hours today?\"", k: "AUTO-REPLY: 8AM–9PM WIB", v: "" },
        { label: "MODULE 03", title: "Clinic Queue", sub: "General Clinic & Visit Status", k: "ACTIVE NUMBER", v: "A-003" },
        { label: "MODULE 04", title: "HRIS & Attendance", sub: "Present, WFH & Leave in One View", k: "TEAM PRESENT", v: "24 / 25" },
      ],
      highlights: [
        { tag: "01 — WORKFLOW", title: "Built Around Real Workflows", desc: "Focused on checkout, staff records, service queues, and lead capture—practical tools your team can use right away." },
        { tag: "02 — PERFORMANCE", title: "Fast & Lightweight on Cloud", desc: "Powered by modern edge hosting and structured storage for snappy performance across mobile and desktop." },
        { tag: "03 — BILINGUAL", title: "Bilingual Ready (ID | EN)", desc: "Built to support local teams as well as international clients and partners." },
      ],
      catalogTag: "SYSTEM CATALOG",
      catalogTitle: "Core Service Showcase",
      viewAll: "VIEW FULL SERVICES →",
      ctaTitle: "Looking to streamline your workflow or launch a digital product?",
      ctaDesc:
        "Share where your current process gets stuck via the contact page or email—we will help scope a practical next step.",
      ctaBtn: "Go to Contact",
    },
  }[lang];

  const tone = (t: "accent" | "amber") => (t === "amber" ? "text-amber" : "text-accent");

  return (
    <div>
      {/* Hero 50/50 */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
          <div className="flex flex-col justify-between border-b border-border px-6 py-14 lg:col-span-6 lg:border-b-0 lg:border-r lg:px-10 lg:py-20">
            <div>
              <span className="inline-block border border-accent/30 bg-mist-blue px-3 py-1 font-mono text-xs font-medium text-accent">
                {copy.badge}
              </span>
              <h1 className="mt-6 font-display text-[34px] leading-[1.1] font-bold tracking-tight text-foreground sm:text-5xl">
                {copy.heroTitle}
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
                {copy.heroDesc}
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <button type="button" onClick={() => onNavigate("services", null)} className="btn-primary px-6 py-3.5 text-sm">
                {copy.ctaPrimary}
              </button>
              <button type="button" onClick={() => onNavigate("contact", null)} className="btn-outline px-6 py-3.5 text-sm">
                {copy.ctaSecondary}
              </button>
            </div>
          </div>

          {/* Matriks 2x2 */}
          <div className="grid bg-muted sm:grid-cols-2 lg:col-span-6">
            {copy.modules.map((m, i) => {
              const amber = i === 1;
              const bg = i === 1 ? "bg-mist-blue/60" : i === 2 ? "bg-muted" : "bg-card";
              const borders =
                i === 0
                  ? "border-b sm:border-r"
                  : i === 1
                    ? "border-b"
                    : i === 2
                      ? "border-b sm:border-b-0 sm:border-r"
                      : "";
              return (
                <button
                  key={m.label}
                  type="button"
                  onClick={() =>
                    onNavigate("demo", (["kasir-pos", "chatbot-cs", "klinik", "hris"] as DemoSlug[])[i])
                  }
                  className={`flex flex-col justify-between border-border p-7 text-left transition hover:bg-mist-blue ${bg} ${borders}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-xs font-semibold ${amber ? "text-amber" : "text-accent"}`}>
                        {m.label}
                      </span>
                      {i < 2 && <span className={`h-2 w-2 ${amber ? "bg-amber" : "bg-accent"}`} />}
                    </div>
                    <h2 className="mt-3 font-display text-lg font-bold text-foreground">{m.title}</h2>
                    <p className="mt-1 text-xs text-muted-foreground">{m.sub}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-border pt-3 font-mono text-xs">
                    <span className={m.v ? "text-muted-foreground" : "text-[11px] text-accent"}>{m.k}</span>
                    {m.v && (
                      <span
                        className={
                          i === 2
                            ? "bg-amber-tint px-2 py-0.5 font-bold text-amber"
                            : i === 3
                              ? "font-bold text-accent"
                              : "font-bold text-foreground"
                        }
                      >
                        {m.v}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 sel fitur */}
      <section className="border-b border-border bg-muted">
        <div className="mx-auto grid max-w-7xl divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {copy.highlights.map((h) => (
            <div key={h.tag} className="p-8">
              <span className="font-mono text-xs font-semibold text-accent">{h.tag}</span>
              <h2 className="mt-2 font-display text-xl font-bold text-foreground">{h.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Indeks layanan */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-foreground pb-6">
          <div>
            <span className="font-mono text-xs font-semibold text-accent">{copy.catalogTag}</span>
            <h2 className="mt-1 font-display text-[26px] font-bold text-foreground sm:text-3xl">
              {copy.catalogTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("services", null)}
            className="font-mono text-xs font-semibold text-accent hover:underline"
          >
            {copy.viewAll}
          </button>
        </div>

        <div className="divide-y divide-border border-b border-border">
          {SHOWCASE_SERVICES.map((svc, i) => (
            <button
              key={svc.slug}
              type="button"
              onClick={() => onNavigate("demo", svc.slug)}
              className="grid w-full gap-3 px-2 py-6 text-left transition hover:bg-muted/70 md:grid-cols-12 md:items-center md:gap-4"
            >
              <div className={`font-mono text-xs font-medium md:col-span-2 ${tone(svc.tone)}`}>
                {String(i + 1).padStart(2, "0")} / {(lang === "id" ? svc.tagId : svc.tagEn).toUpperCase()}
              </div>
              <div className="font-display text-lg font-bold text-foreground md:col-span-4">
                {lang === "id" ? svc.titleId : svc.titleEn}
              </div>
              <div className="text-sm text-muted-foreground md:col-span-6">
                {lang === "id" ? svc.hookId : svc.hookEn}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* CTA kobalt */}
      <section className="bg-accent text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-14">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{copy.ctaTitle}</h2>
            <p className="mt-2 text-sm text-white/85 sm:text-base">{copy.ctaDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("contact", null)}
            className="bg-white px-6 py-3.5 text-sm font-bold text-accent transition hover:bg-mist-blue"
          >
            {copy.ctaBtn}
          </button>
        </div>
      </section>
    </div>
  );
}
