import { useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Navbar, PageRoute } from "./components/Navbar";
import { ChatbotDemoPage } from "./demos/ChatbotDemoPage";
import { ClinicDemoPage } from "./demos/ClinicDemoPage";
import { HrisDemoPage } from "./demos/HrisDemoPage";
import { PosDemoPage } from "./demos/PosDemoPage";
import { WebLandingDemoPage } from "./demos/WebLandingDemoPage";
import { Lang } from "./data/i18n";
import { ContactPage } from "./pages/ContactPage";
import { DemoCatalogPage } from "./pages/DemoCatalogPage";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";

export type DemoSlug =
  | "kasir-pos"
  | "website"
  | "landing-page"
  | "chatbot-cs"
  | "chatbot-leads"
  | "klinik"
  | "hris";

const VALID_SLUGS: DemoSlug[] = [
  "kasir-pos",
  "website",
  "landing-page",
  "chatbot-cs",
  "chatbot-leads",
  "klinik",
  "hris",
];

function getInitialRoute(): { route: PageRoute; demoSlug: DemoSlug | null } {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path.startsWith("/demo/")) {
    const rawSlug = path.replace("/demo/", "") as DemoSlug;
    return {
      route: "demo",
      demoSlug: VALID_SLUGS.includes(rawSlug) ? rawSlug : null,
    };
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

  const renderDemoDetail = (slug: DemoSlug) => {
    switch (slug) {
      case "kasir-pos":
        return <PosDemoPage lang={lang} onNavigate={navigate} />;
      case "website":
        return <WebLandingDemoPage mode="website" lang={lang} onNavigate={navigate} />;
      case "landing-page":
        return <WebLandingDemoPage mode="landing-page" lang={lang} onNavigate={navigate} />;
      case "chatbot-cs":
        return <ChatbotDemoPage mode="chatbot-cs" lang={lang} onNavigate={navigate} />;
      case "chatbot-leads":
        return <ChatbotDemoPage mode="chatbot-leads" lang={lang} onNavigate={navigate} />;
      case "klinik":
        return <ClinicDemoPage lang={lang} onNavigate={navigate} />;
      case "hris":
        return <HrisDemoPage lang={lang} onNavigate={navigate} />;
      default:
        return <DemoCatalogPage lang={lang} onNavigate={navigate} />;
    }
  };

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

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="widyara-blob absolute -top-28 -right-24 h-80 w-80 rounded-full bg-gradient-to-br from-blue-600/12 via-teal-500/12 to-emerald-500/10 blur-3xl" />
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
        {route === "home" && <HomePage lang={lang} onNavigate={navigate} />}
        {route === "services" && <ServicesPage lang={lang} onNavigate={navigate} />}
        {route === "contact" && <ContactPage lang={lang} />}
        {route === "demo" &&
          (demoSlug ? (
            renderDemoDetail(demoSlug)
          ) : (
            <DemoCatalogPage lang={lang} onNavigate={navigate} />
          ))}
      </main>

      <Footer lang={lang} />
    </div>
  );
}
