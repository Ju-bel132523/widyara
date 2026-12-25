import { useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { AiChatWidget } from "./components/AiChatWidget";
import { Navbar, PageRoute } from "./components/Navbar";
import { ChatbotDemoPage } from "./demos/ChatbotDemoPage";
import { ClinicDemoPage } from "./demos/ClinicDemoPage";
import { HrisDemoPage } from "./demos/HrisDemoPage";
import { PosDemoPage } from "./demos/PosDemoPage";
import { WebLandingDemoPage } from "./demos/WebLandingDemoPage";
import { Lang } from "./data/i18n";
import { ErpDemoPage } from "./demos/ErpDemoPage";
import { ContactPage } from "./pages/ContactPage";
import { DemoCatalogPage } from "./pages/DemoCatalogPage";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { HowItWorksPage } from "./pages/HowItWorksPage";
import { CaseStudiesPage } from "./pages/CaseStudiesPage";

export type DemoSlug =
  | "kasir-pos"
  | "website"
  | "landing-page"
  | "chatbot-cs"
  | "chatbot-leads"
  | "klinik"
  | "hris"
  | "erp";

const VALID_SLUGS: DemoSlug[] = [
  "kasir-pos",
  "website",
  "landing-page",
  "chatbot-cs",
  "chatbot-leads",
  "klinik",
  "hris",
  "erp",
];

function getInitialRoute(): { route: PageRoute; demoSlug: DemoSlug | null } {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path.startsWith("/demo/")) {
    const rawSlug = path.replace("/demo/", "") as DemoSlug;
    return VALID_SLUGS.includes(rawSlug)
      ? { route: "demo", demoSlug: rawSlug }
      : { route: "not-found", demoSlug: null };
  }
  if (path === "/demo") return { route: "demo", demoSlug: null };
  if (path === "/layanan" || path === "/services") return { route: "services", demoSlug: null };
  if (path === "/kontak" || path === "/contact") return { route: "contact", demoSlug: null };
  if (path === "/privacy") return { route: "privacy", demoSlug: null };
  if (path === "/cara-kerja") return { route: "how-it-works", demoSlug: null };
  if (path === "/studi-kasus") return { route: "case-studies", demoSlug: null };
  if (path === "/") return { route: "home", demoSlug: null };
  return { route: "not-found", demoSlug: null };
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem("widyara-lang");
      if (saved === "id" || saved === "en") return saved;
    } catch {
      /* storage unavailable */
    }
    return navigator.language?.toLowerCase().startsWith("id") ? "id" : "en";
  });
  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem("widyara-lang", next);
    } catch {
      /* storage unavailable */
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "id"
        ? "widyara.my.id — Solusi Digital & Sistem Operasional"
        : "widyara.my.id — Digital Solutions & Business Systems";
  }, [lang]);

  const initial = getInitialRoute();
  const [route, setRoute] = useState<PageRoute>(initial.route);
  const [demoSlug, setDemoSlug] = useState<DemoSlug | null>(initial.demoSlug);
  const [pageTransitionKey, setPageTransitionKey] = useState<number>(0);

  useEffect(() => {
    if (route !== "not-found") return;
    const prevTitle = document.title;
    document.title =
      lang === "id"
        ? "Halaman tidak ditemukan — widyara.my.id"
        : "Page not found — widyara.my.id";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => {
      meta.remove();
      document.title = prevTitle;
    };
  }, [route, lang]);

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

    useEffect(() => {
    const onPop = () => {
      const r = getInitialRoute();
      setRoute(r.route);
      setDemoSlug(r.demoSlug);
      setPageTransitionKey((k) => k + 1);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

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
            : nextRoute === "privacy"
              ? "/privacy"
              : nextRoute === "how-it-works"
                ? "/cara-kerja"
                : nextRoute === "case-studies"
                  ? "/studi-kasus"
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
      case "erp":
        return <ErpDemoPage lang={lang} onNavigate={navigate} />;
      default:
        return <DemoCatalogPage lang={lang} onNavigate={navigate} />;
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      <style>{`
        @keyframes widyaraFadeUp {
          from { opacity: 0; transform: translate3d(0, 14px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .widyara-page-enter {
          animation: widyaraFadeUp 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      <Navbar
        lang={lang}
        onToggleLang={setLang}
        route={route}
        onNavigate={(r) => navigate(r, null)}
      />

      <main key={pageTransitionKey} className="widyara-page-enter w-full flex-1">
        {route === "home" ? (
          <HomePage lang={lang} onNavigate={navigate} />
        ) : (
          <div className="mx-auto w-full max-w-7xl px-6 py-10">
            {route === "services" && <ServicesPage lang={lang} onNavigate={navigate} />}
            {route === "contact" && <ContactPage lang={lang} onNavigate={navigate} />}
            {route === "not-found" && <NotFoundPage lang={lang} onNavigate={navigate} />}
            {route === "privacy" && <PrivacyPage lang={lang} onNavigate={navigate} />}
            {route === "how-it-works" && <HowItWorksPage lang={lang} onNavigate={navigate} />}
            {route === "case-studies" && <CaseStudiesPage lang={lang} onNavigate={navigate} />}
            {route === "demo" &&
              (demoSlug ? (
                renderDemoDetail(demoSlug)
              ) : (
                <DemoCatalogPage lang={lang} onNavigate={navigate} />
              ))}
          </div>
        )}
      </main>

      <Footer lang={lang} onNavigate={(r) => navigate(r, null)} />
      <AiChatWidget
        lang={lang}
        hidden={route === "demo" && (demoSlug === "chatbot-cs" || demoSlug === "chatbot-leads")}
        onOpenContact={() => navigate("contact", null)}
      />
    </div>
  );
}
