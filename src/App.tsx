import { useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Navbar, PageRoute } from "./components/Navbar";
import { CONTACT_WA_INTL, Lang, TRANSLATIONS } from "./data/i18n";

export type DemoSlug =
  | "kasir-pos"
  | "website"
  | "landing-page"
  | "chatbot-cs"
  | "chatbot-leads"
  | "klinik"
  | "hris";

function getInitialRoute(): { route: PageRoute; demoSlug: DemoSlug | null } {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path.startsWith("/demo/")) {
    const slug = path.replace("/demo/", "") as DemoSlug;
    return { route: "demo", demoSlug: slug || null };
  }
  if (path === "/demo") return { route: "demo", demoSlug: null };
  if (path === "/layanan" || path === "/services") return { route: "services", demoSlug: null };
  if (path === "/kontak" || path === "/contact") return { route: "contact", demoSlug: null };
  return { route: "home", demoSlug: null };
}

export default function App() {
  const [lang, setLang] = useState<Lang>("id");
  const initial = getInitialRoute();
  const [route, setRoute] = useState<PageRoute>(initial.route);
  const [demoSlug, setDemoSlug] = useState<DemoSlug | null>(initial.demoSlug);
  const [pageTransitionKey, setPageTransitionKey] = useState<number>(0);

  useEffect(() => {
    const onPopState = () => {
      const next = getInitialRoute();
      setRoute(next.route);
      setDemoSlug(next.demoSlug);
      setPageTransitionKey((k) => k + 1);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-6");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route, demoSlug, pageTransitionKey]);

  const navigate = (nextRoute: PageRoute, slug: DemoSlug | null = null) => {
    setRoute(nextRoute);
    setDemoSlug(slug);
    setPageTransitionKey((k) => k + 1);

    const targetPath =
      nextRoute === "home"
        ? "/"
        : nextRoute === "demo"
          ? slug
            ? `/demo/${slug}`
            : "/demo"
          : nextRoute === "services"
            ? "/layanan"
            : "/kontak";

    window.history.pushState({}, "", targetPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const t = TRANSLATIONS[lang];

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-slate-50 text-slate-900">
      <style>{`
        @keyframes widyaraFloatSlow {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(18px, -22px, 0) scale(1.06); }
        }
        @keyframes widyaraFadeUp {
          from { opacity: 0; transform: translate3d(0, 14px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .widyara-blob {
          animation: widyaraFloatSlow 11s ease-in-out infinite;
        }
        .widyara-page-enter {
          animation: widyaraFadeUp 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Ambient gradient motion yang halus dan tidak menumpuk */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="widyara-blob absolute -top-28 -right-24 h-80 w-80 rounded-full bg-gradient-to-br from-blue-600/12 via-teal-500/12 to-emerald-500/10 blur-3xl"
        />
        <div
          className="widyara-blob absolute top-1/2 -left-28 h-72 w-72 rounded-full bg-gradient-to-tr from-emerald-500/10 via-teal-500/10 to-blue-700/10 blur-3xl"
          style={{ animationDelay: "-5s" }}
        />
      </div>

      <Navbar
        lang={lang}
        onToggleLang={setLang}
        route={route}
        onNavigate={(r) => navigate(r, null)}
      />

      <main
        key={pageTransitionKey}
        className="widyara-page-enter mx-auto w-full max-w-6xl flex-1 px-4 py-10"
      >
        {route === "home" && (
          <section className="space-y-8">
            <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-7 shadow-sm backdrop-blur-xs sm:p-11">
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
                  onClick={() => navigate("demo", null)}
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
            </div>

            <div
              data-reveal
              className="opacity-0 translate-y-6 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-700"
            >
              <p className="text-sm text-slate-600">
                Rute aktif: <strong className="text-slate-900">{route}</strong>
                {demoSlug ? ` (/demo/${demoSlug})` : ""} • Bahasa:{" "}
                <strong className="text-teal-700">{lang.toUpperCase()}</strong>
              </p>
            </div>
          </section>
        )}

        {route !== "home" && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <p className="text-sm text-slate-600">
              Halaman aktif: <strong className="text-slate-900">{route}</strong>
              {demoSlug ? ` — /demo/${demoSlug}` : ""} ({lang.toUpperCase()})
            </p>
          </div>
        )}
      </main>

      <Footer lang={lang} />
    </div>
  );
      }
