import { useState } from "react";
import { Lang, TRANSLATIONS } from "../data/i18n";

export type PageRoute = "home" | "demo" | "services" | "contact";

interface NavbarProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Navbar({ lang, onToggleLang, route, onNavigate }: NavbarProps) {
  const t = TRANSLATIONS[lang].nav;
  const [open, setOpen] = useState(false);

  const items: { key: PageRoute; label: string }[] = [
    { key: "home", label: t.home },
    { key: "demo", label: t.demo },
    { key: "services", label: t.services },
    { key: "contact", label: t.contact },
  ];

  const go = (key: PageRoute) => {
    setOpen(false);
    onNavigate(key);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <button
          type="button"
          onClick={() => go("home")}
          className="text-left text-base font-medium text-foreground"
        >
          widyara<span className="text-accent">.my.id</span>
        </button>

        <nav className="hidden items-center gap-2 md:flex">
          {items.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => go(item.key)}
              className={`rounded-sm px-3 py-1.5 text-sm font-medium transition ${
                route === item.key
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-sm border border-border bg-muted p-0.5 text-xs font-medium">
            <button
              type="button"
              onClick={() => onToggleLang("id")}
              aria-pressed={lang === "id"}
              className={`rounded-md px-2.5 py-1 ${
                lang === "id" ? "bg-card text-foreground" : "text-muted-foreground"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onToggleLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-md px-2.5 py-1 ${
                lang === "en" ? "bg-card text-foreground" : "text-muted-foreground"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-border text-foreground md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-card px-4 py-3 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {items.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => go(item.key)}
                className={`rounded-sm px-3 py-2.5 text-left text-sm font-medium transition ${
                  route === item.key
                    ? "bg-muted text-foreground"
                    : "text-foreground/90 hover:bg-muted"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
