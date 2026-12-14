import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";
import { HeroMockup } from "../components/HeroMockup";

interface HomePageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

const SHOWCASE_SERVICES = [
  {
    tagId: "Kasir & Stok",
    tagEn: "POS & Inventory",
    titleId: "Aplikasi Kasir POS",
    titleEn: "POS Cashier System",
    hookId: "Catat transaksi cepat, potong stok otomatis, dan pantau omzet tanpa rekap manual di akhir hari.",
    hookEn: "Record fast checkouts, deduct stock automatically, and track sales without end-of-day spreadsheet chaos.",
  },
  {
    tagId: "Kehadiran & SDM",
    tagEn: "People & Attendance",
    titleId: "HRIS & Absensi Tim",
    titleEn: "HRIS & Team Attendance",
    hookId: "Rapikan data karyawan, status hadir/WFH/cuti, dan catatan operasional tim dalam satu sistem terpusat.",
    hookEn: "Centralize employee profiles, present/WFH/leave status, and team records in one clear workspace.",
  },
  {
    tagId: "Antrean & Layanan",
    tagEn: "Queues & Care",
    titleId: "Sistem Manajemen Klinik",
    titleEn: "Clinic Management System",
    hookId: "Atur antrean pasien per poli dan status pemeriksaan agar alur layanan klinik lebih tertib dan cepat.",
    hookEn: "Organize polyclinic queues and patient visit stages so front-desk and care flows stay smooth.",
  },
  {
    tagId: "Etalase & Konversi",
    tagEn: "Storefront & Conversion",
    titleId: "Website & Landing Page",
    titleEn: "Websites & Landing Pages",
    hookId: "Hadirkan profil usaha dan halaman penawaran yang jelas, cepat diakses, dan siap mengubah pengunjung jadi prospek.",
    hookEn: "Launch crisp company profiles and focused landing pages built for speed and clear conversion.",
  },
  {
    tagId: "Respons & Prospek",
    tagEn: "Support & Leads",
    titleId: "AI Chatbot CS & Pencari Leads",
    titleEn: "AI CS & Lead Chatbots",
    hookId: "Jawab pertanyaan umum pelanggan lebih cepat dan saring kebutuhan calon klien otomatis sebelum masuk ke tim Anda.",
    hookEn: "Answer routine customer questions fast and qualify incoming leads before they reach your inbox.",
  },
];

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const copy = {
    id: {
      nicheBadge: "Sistem Operasional & Web untuk Bisnis Tumbuh • ID & Global",
      heroTitle: "Operasional bisnis lebih tertib tanpa sistem yang bikin tim kewalahan.",
      heroDesc:
        "Widyara membangun website, landing page, AI chatbot, kasir POS, sistem klinik, dan HRIS yang ringan, terstruktur, dan disesuaikan dengan alur kerja nyata usaha Anda.",
      ctaPrimary: "Jelajahi Layanan",
      ctaSecondary: "Diskusi via Email",
      highlights: [
        {
          title: "Fokus Alur Kerja Nyata",
          desc: "Dirancang untuk kasir, administrasi, antrean layanan, dan penangkapan prospek—bukan sekadar tampilan kosong.",
        },
        {
          title: "Cepat & Ringan di Cloud",
          desc: "Berjalan di infrastruktur edge modern dengan database terstruktur agar responsif di perangkat desktop maupun mobile.",
        },
        {
          title: "Siap Dwibahasa (ID | EN)",
          desc: "Mendukung kebutuhan operasional lokal maupun komunikasi dengan klien atau mitra internasional.",
        },
      ],
      showcaseTitle: "Etalase Layanan Utama",
      showcaseSubtitle:
        "Ringkasan solusi yang kami siapkan sesuai tahap dan kebutuhan operasional usaha Anda.",
      viewAllServices: "Lihat Detail Layanan",
      bottomCtaTitle: "Punya alur kerja atau kebutuhan sistem yang ingin dirapikan?",
      bottomCtaDesc:
        "Ceritakan kondisi operasional Anda saat ini lewat halaman kontak atau kirim email langsung—kami bantu petakan solusi yang paling pas.",
      bottomCtaBtn: "Kirim Pesan / Email",
    },
    en: {
      nicheBadge: "Operational Systems & Web for Growing Businesses • ID & Global",
      heroTitle: "Cleaner business operations without heavy software slowing your team down.",
      heroDesc:
        "Widyara builds websites, landing pages, AI chatbots, POS, clinic workflows, and HRIS tailored to how your business actually runs.",
      ctaPrimary: "Explore Services",
      ctaSecondary: "Reach Out by Email",
      highlights: [
        {
          title: "Built Around Real Workflows",
          desc: "Focused on checkout, staff records, service queues, and lead capture—practical tools your team can use right away.",
        },
        {
          title: "Fast & Lightweight on Cloud",
          desc: "Powered by modern edge hosting and structured storage for snappy performance across mobile and desktop.",
        },
        {
          title: "Bilingual Ready (ID | EN)",
          desc: "Built to support local teams as well as international clients and partners.",
        },
      ],
      showcaseTitle: "Core Service Showcase",
      showcaseSubtitle:
        "A quick look at the systems we build based on your operational priorities.",
      viewAllServices: "View Full Services",
      bottomCtaTitle: "Looking to streamline your workflow or launch a digital product?",
      bottomCtaDesc:
        "Share where your current process gets stuck via the contact page or email—we will help scope a practical next step.",
      bottomCtaBtn: "Go to Contact",
    },
  }[lang];

  return (
    <div className="space-y-12">
      {/* Hero: pita gelap selebar layar dengan mockup demo */}
      <section className="relative left-1/2 -mt-10 w-screen -translate-x-1/2 bg-[#121212] text-white">
        <div className="mx-auto max-w-6xl px-4 pb-6 pt-12 text-center sm:pt-16">
          <span className="inline-flex rounded-sm border border-white/20 px-3.5 py-1 text-xs font-medium text-white/80">
            {copy.nicheBadge}
          </span>

          <h1 className="mx-auto mt-5 max-w-3xl text-[25px] leading-[30px] font-medium text-white sm:text-[40px] sm:leading-[48px]">
            {copy.heroTitle}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#a0a0a0] sm:text-lg">
            {copy.heroDesc}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate("services", null)}
              className="btn-primary btn-cta px-6 py-1 transition"
            >
              {copy.ctaPrimary}
            </button>

            <button
              type="button"
              onClick={() => onNavigate("contact", null)}
              className="btn-secondary btn-cta px-6 py-1 transition"
            >
              {copy.ctaSecondary}
            </button>
          </div>

          <HeroMockup lang={lang} />
        </div>
      </section>

      {/* Value Pillars */}
      <section className="grid gap-5 md:grid-cols-3">
        {copy.highlights.map((item) => (
          <div
            key={item.title}
            data-reveal
            className="rounded-lg border border-border bg-card p-6 transition duration-300"
          >
            <h2 className="text-lg font-medium text-foreground">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Service Showcase (Tanpa tombol Buka Demo) */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-medium text-foreground sm:text-[32px] sm:leading-[36px]">
              {copy.showcaseTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {copy.showcaseSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("services", null)}
            className="rounded-sm border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:border-accent hover:text-foreground"
          >
            {copy.viewAllServices}
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SHOWCASE_SERVICES.map((srv) => (
            <article
              key={srv.titleEn}
              data-reveal
              className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 transition duration-300"
            >
              <div>
                <span className="inline-flex rounded-sm bg-muted px-3 py-1 text-xs font-medium text-foreground/90">
                  {lang === "id" ? srv.tagId : srv.tagEn}
                </span>
                <h3 className="mt-4 text-lg font-medium text-foreground">
                  {lang === "id" ? srv.titleId : srv.titleEn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {lang === "id" ? srv.hookId : srv.hookEn}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        data-reveal
        className="flex flex-wrap items-center justify-between gap-6 rounded-lg border border-border bg-card p-7 sm:p-9"
      >
        <div className="max-w-2xl">
          <h2 className="text-2xl font-medium text-foreground">
            {copy.bottomCtaTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {copy.bottomCtaDesc}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("contact", null)}
          className="rounded-sm bg-accent px-5 py-3 text-sm font-medium text-white transition hover:bg-accent/85"
        >
          {copy.bottomCtaBtn}
        </button>
      </section>
    </div>
  );
}
