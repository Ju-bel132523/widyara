import { useState } from "react";
import { Lang, TRANSLATIONS } from "../data/i18n";

export type PageRoute = "home" | "demo" | "services" | "contact";

interface NavbarProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const UTILITY = {
  id: {
    left: "WIDYARA DIGITAL SOLUSINDO — SISTEM OPERASIONAL & WEB",
    right: "STATUS: TERSEDIA UNTUK PROYEK BARU (ID | EN)",
    cta: "Mulai Konsultasi",
  },
  en: {
    left: "WIDYARA DIGITAL SOLUSINDO — OPERATIONAL SYSTEMS & WEB",
    right: "STATUS: AVAILABLE FOR NEW PROJECTS (ID | EN)",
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
    { key: "demo", label: t.demo },
    { key: "contact", label: t.contact },
  ];

  const go = (key: PageRoute) => {
    setOpen(false);
    onNavigate(key);
  };

  return (
    <>
      <div className="border-b border-border bg-muted">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 font-mono text-[11px] text-muted-foreground">
          <span className="truncate">{u.left}</span>
          <span className="hidden shrink-0 md:inline">{u.right}</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-4">
          <button
            type="button"
            onClick={() => go("home")}
            className="font-display text-xl font-bold tracking-tight text-foreground"
          >
            widyara<span className="text-accent">.my.id</span>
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
