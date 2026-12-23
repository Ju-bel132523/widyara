import { useState } from "react";
import { Lang, TRANSLATIONS } from "../data/i18n";
import logo from "../Assets/Services/logo-widyara.webp";

export type PageRoute =
  | "home"
  | "services"
  | "contact"
  | "demo"
  | "not-found"
  | "privacy"
  | "how-it-works"
  | "case-studies";

interface NavbarProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const UTILITY = {
  id: {
    ticker: [
      "Widyara Digital Solusindo",
      "Website & landing page",
      "Aplikasi kasir POS",
      "AI chatbot customer service",
      "HRIS & Mini ERP",
      "Sistem manajemen klinik",
      "Terbuka untuk proyek baru",
      "Konsultasi lewat email atau WhatsApp",
    ],
    cta: "Mulai Konsultasi",
  },
  en: {
    ticker: [
      "Widyara Digital Solusindo",
      "Websites & landing pages",
      "POS cashier apps",
      "AI customer service chatbots",
      "HRIS & Mini ERP",
      "Clinic management systems",
      "Open for new projects",
      "Reach us by email or WhatsApp",
    ],
    cta: "Start a Consultation",
  },
};

export function Navbar({ lang, onToggleLang, route, onNavigate }: NavbarProps) {
  const t = TRANSLATIONS[lang].nav;
  const u = UTILITY[lang];
  const [open, setOpen] = useState(false);

  const items: { key: PageRoute; label: string }[] = [
  { key: "home", label: t.home },
  { key: "services", label: t.services },
  { key: "how-it-works", label: lang === "id" ? "Cara Kerja" : "How It Works" },
  { key: "case-studies", label: lang === "id" ? "Studi Kasus" : "Case Studies" },
  { key: "demo", label: t.demo },
  { key: "contact", label: t.contact },
];

  const go = (key: PageRoute) => {
    setOpen(false);
    onNavigate(key);
  };

  return (
    <>
      <div className="widyara-marquee overflow-hidden border-b border-border bg-muted">
        <div className="widyara-marquee-track py-2 font-mono text-[11px] uppercase text-muted-foreground">
          {[0, 1].map((dup) => (
            <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center">
              {[...u.ticker, ...u.ticker].map((item, i) => (
                <span key={i} className="flex items-center">
                  <span className="px-6">{item}</span>
                  <span className="text-accent">■</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-4">
          <button type="button" onClick={() => go("home")} aria-label="Widyara">
            <img src={logo} alt="Widyara" className="h-9 w-auto md:h-10" />
          </button>

          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            {items.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => go(item.key)}
                className={`transition ${
                  route === item.key
                    ? "font-semibold text-accent"
                    : "hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex border border-border bg-muted font-mono text-xs">
              <button
                type="button"
                onClick={() => onToggleLang("id")}
                aria-pressed={lang === "id"}
                className={`px-2.5 py-1 ${
                  lang === "id" ? "bg-foreground text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => onToggleLang("en")}
                aria-pressed={lang === "en"}
                className={`px-2.5 py-1 ${
                  lang === "en" ? "bg-foreground text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => go("contact")}
              className="btn-primary label-mono hidden px-4 py-2 md:inline-flex md:items-center"
            >
              {u.cta}
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={open}
              className="flex h-9 w-9 items-center justify-center border border-border text-foreground md:hidden"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-border bg-background md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col divide-y divide-border px-6">
              {items.map((item, i) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => go(item.key)}
                  className={`flex items-center justify-between py-3.5 text-left text-sm font-medium ${
                    route === item.key ? "text-accent" : "text-foreground"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => go("contact")}
                className="btn-primary label-mono my-4 px-4 py-3"
              >
                {u.cta}
              </button>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
