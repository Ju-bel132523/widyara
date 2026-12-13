import { DemoSlug, PageRoute } from "../App";
import { CONTACT_WA_INTL, Lang } from "../data/i18n";
import { SERVICES } from "../data/services";

interface ServicesPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

export function ServicesPage({ lang, onNavigate }: ServicesPageProps) {
  const copy = {
    id: {
      badge: "Katalog Layanan",
      title: "Layanan Digital & Sistem Operasional",
      subtitle:
        "Setiap layanan dapat disesuaikan dengan alur kerja bisnis Anda dan diuji coba melalui halaman demo interaktif.",
      demoBtn: "Coba Demo",
      inquireBtn: "Tanya Paket",
      bottomTitle: "Butuh sistem yang benar-benar sesuai alur bisnis Anda?",
      bottomDesc:
        "Diskusikan kebutuhan proyek via formulir kontak atau langsung chat ke WhatsApp.",
      goContact: "Buka Halaman Kontak",
      waBtn: "Chat WhatsApp",
    },
    en: {
      badge: "Service Catalog",
      title: "Digital & Operational System Services",
      subtitle:
        "Every service can be tailored to your business workflow and tested via interactive demo pages.",
      demoBtn: "Try Demo",
      inquireBtn: "Ask Pricing",
      bottomTitle: "Need a system tailored to your exact workflow?",
      bottomDesc:
        "Share your requirements through the contact form or reach out directly on WhatsApp.",
      goContact: "Go to Contact Page",
      waBtn: "Chat WhatsApp",
    },
  }[lang];

  return (
    <div className="space-y-10">
      <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-10">
        <span className="inline-block rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800">
          {copy.badge}
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {copy.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">{copy.subtitle}</p>
      </section>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <article
            key={service.slug}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-teal-600/50 hover:shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-teal-800">
                  {service.badge[lang]}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  {service.demoPath}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-slate-900">
                {service.title[lang]}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {service.summary[lang]}
              </p>

              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                {service.features[lang].map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-700 to-emerald-500" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate("demo", service.slug)}
                className="flex-1 rounded-xl bg-gradient-to-r from-blue-700 via-teal-600 to-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
              >
                {copy.demoBtn}
              </button>
              <button
                type="button"
                onClick={() => onNavigate("contact", null)}
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-900"
              >
                {copy.inquireBtn}
              </button>
            </div>
          </article>
        ))}
      </section>

      <section
        data-reveal
        className="opacity-0 translate-y-6 rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-700 sm:flex sm:items-center sm:justify-between sm:p-9"
      >
        <div className="max-w-xl">
          <h2 className="text-xl font-bold text-slate-900">{copy.bottomTitle}</h2>
          <p className="mt-1.5 text-sm text-slate-600">{copy.bottomDesc}</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-3 sm:mt-0">
          <button
            type="button"
            onClick={() => onNavigate("contact", null)}
            className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            {copy.goContact}
          </button>
          <a
            href={`https://wa.me/${CONTACT_WA_INTL}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-teal-600/40 bg-teal-50 px-4 py-2.5 text-sm font-semibold text-teal-800 transition hover:bg-teal-100"
          >
            {copy.waBtn}
          </a>
        </div>
      </section>
    </div>
  );
}
