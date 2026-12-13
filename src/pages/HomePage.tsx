import { DemoSlug, PageRoute } from "../App";
import { CONTACT_WA_INTL, Lang, TRANSLATIONS } from "../data/i18n";
import { SERVICES } from "../data/services";

interface HomePageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const t = TRANSLATIONS[lang];

  const copy = {
    id: {
      featuredTitle: "Layanan & Demo Siap Dicoba",
      featuredSub:
        "Buka halaman demo masing-masing layanan untuk menguji alur kerja secara langsung.",
      allServices: "Lihat Semua Layanan",
      openDemo: "Buka Demo",
      highlights: [
        {
          title: "Arsitektur Cloudflare + D1",
          desc: "Respons cepat secara global dengan database SQLite D1 tanpa ribet kelola server manual.",
        },
        {
          title: "Siap Pasar Lokal & Global",
          desc: "Antarmuka dwibahasa ID | EN dengan alur komunikasi yang jelas untuk klien dalam maupun luar negeri.",
        },
        {
          title: "Kustom Sesuai Operasional",
          desc: "Dibangun terarah untuk kebutuhan nyata bisnis mulai dari kasir, klinik, hingga otomasi chat.",
        },
      ],
    },
    en: {
      featuredTitle: "Services & Live Demos",
      featuredSub:
        "Open each service demo page to test interactive workflows directly.",
      allServices: "View All Services",
      openDemo: "Open Demo",
      highlights: [
        {
          title: "Cloudflare + D1 Architecture",
          desc: "Low-latency edge delivery paired with D1 SQLite without manual server maintenance.",
        },
        {
          title: "Built for Local & Global Clients",
          desc: "Bilingual ID | EN interface designed for both domestic and international businesses.",
        },
        {
          title: "Tailored to Real Workflows",
          desc: "Structured around practical operations from POS and clinics to automated chat flows.",
        },
      ],
    },
  }[lang];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="rounded-3xl border border-slate-200/90 bg-white/95 p-7 shadow-xs backdrop-blur-xs sm:p-11">
        <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/80 px-3.5 py-1 text-xs font-semibold text-teal-800">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          {t.hero.badge}
        </span>

        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          {t.hero.title}
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {t.hero.subtitle}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate("demo", null)}
            className="rounded-xl bg-gradient-to-r from-blue-700 via-teal-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
          >
            {t.hero.ctaPrimary}
          </button>

          <a
            href={`https://wa.me/${CONTACT_WA_INTL}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition duration-200 hover:-translate-y-0.5 hover:border-teal-600 hover:text-teal-700"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>
      </section>

      {/* Value Highlights */}
      <section
        data-reveal
        className="opacity-0 translate-y-6 grid gap-4 transition-all duration-700 sm:grid-cols-3"
      >
        {copy.highlights.map((item) => (
          <div
            key={item.title}
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-teal-500/50 hover:shadow-sm"
          >
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-blue-700 to-emerald-500 transition-all duration-300 group-hover:w-16" />
            <h2 className="mt-4 text-base font-bold text-slate-900">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Featured Demo Cards */}
      <section
        data-reveal
        className="opacity-0 translate-y-6 space-y-5 transition-all duration-700"
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {copy.featuredTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{copy.featuredSub}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("services", null)}
            className="self-start rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-900 sm:self-auto"
          >
            {copy.allServices}
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.slice(0, 6).map((service) => (
            <div
              key={service.slug}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-teal-600/50 hover:shadow-sm"
            >
              <div>
                <span className="inline-block rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-teal-800">
                  {service.badge[lang]}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {service.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.summary[lang]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate("demo", service.slug)}
                className="mt-5 inline-flex items-center justify-between rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition group-hover:bg-gradient-to-r group-hover:from-blue-700 group-hover:to-emerald-600"
              >
                <span>{copy.openDemo}</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
