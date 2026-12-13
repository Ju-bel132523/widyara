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

  const items: { key: PageRoute; label: string }[] = [
    { key: "home", label: t.home },
    { key: "demo", label: t.demo },
    { key: "services", label: t.services },
    { key: "contact", label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="text-left text-base font-bold tracking-tight text-slate-900"
        >
          widyara<span className="text-teal-600">.my.id</span>
        </button>

        <nav className="flex items-center gap-1 sm:gap-2">
          {items.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigate(item.key)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                route === item.key
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => onToggleLang("id")}
            className={`rounded-md px-2 py-1 ${
              lang === "id" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500"
            }`}
          >
            ID
          </button>
          <button
            type="button"
            onClick={() => onToggleLang("en")}
            className={`rounded-md px-2 py-1 ${
              lang === "en" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500"
            }`}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
