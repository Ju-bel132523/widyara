import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";
import { SERVICES } from "../data/services";

interface DemoCatalogPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

export function DemoCatalogPage({ lang, onNavigate }: DemoCatalogPageProps) {
  const copy = {
    id: {
      badge: "Pusat Demo Interaktif",
      title: "Pilih Layanan untuk Mencoba Demo",
      subtitle:
        "Setiap kartu mengarah ke halaman demo khusus seperti /demo/kasir-pos, /demo/website, /demo/chatbot-cs, dan lainnya.",
      launchBtn: "Masuk Halaman Demo",
      routeLabel: "Rute",
    },
    en: {
      badge: "Interactive Demo Hub",
      title: "Select a Service to Launch Its Demo",
      subtitle:
        "Each card opens its dedicated route such as /demo/kasir-pos, /demo/website, /demo/chatbot-cs, and more.",
      launchBtn: "Launch Demo Page",
      routeLabel: "Route",
    },
  }[lang];

  return (
    <div className="space-y-9">
      <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-10">
        <span className="inline-block rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800">
          {copy.badge}
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {copy.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">{copy.subtitle}</p>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <div
            key={service.slug}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-teal-600/50 hover:shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-teal-800">
                  {service.badge[lang]}
                </span>
                <span className="rounded bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-500">
                  {service.demoPath}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-slate-900">
                {service.title[lang]}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {service.summary[lang]}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {service.features[lang].map((feat) => (
                  <span
                    key={feat}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600"
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("demo", service.slug)}
              className="mt-6 flex w-full items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition group-hover:bg-gradient-to-r group-hover:from-blue-700 group-hover:to-emerald-600"
            >
              <span>{copy.launchBtn}</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
