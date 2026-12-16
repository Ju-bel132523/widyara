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
      <section className="rounded-lg border border-border bg-card p-7 sm:p-10">
        <span className="inline-block rounded-sm border border-accent/30 bg-mist-blue px-3.5 py-1 text-xs font-medium text-accent font-mono uppercase">
          {copy.badge}
        </span>
        <h1 className="mt-4 text-[25px] leading-[30px] font-bold text-foreground sm:text-[40px] sm:leading-[48px]">
          {copy.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">{copy.subtitle}</p>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <div
            key={service.slug}
            className="group flex flex-col justify-between rounded-lg border border-border bg-card p-6 transition duration-200 hover:border-accent hover:"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-accent font-mono">
                  {service.badge[lang]}
                </span>
                <span className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                  {service.demoPath}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-foreground">
                {service.title[lang]}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.summary[lang]}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {service.features[lang].map((feat) => (
                  <span
                    key={feat}
                    className="rounded-sm border border-border bg-muted px-2.5 py-1 text-xs text-muted-foreground font-mono"
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("demo", service.slug)}
              className="mt-6 flex w-full items-center justify-between rounded-sm bg-accent px-4 py-3 text-sm font-medium text-white transition group-hover:bg-accent/85"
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
