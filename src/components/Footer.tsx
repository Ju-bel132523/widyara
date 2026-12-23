import { Lang, TRANSLATIONS } from "../data/i18n";
import { PageRoute } from "./Navbar";

interface FooterProps {
  lang: Lang;
  onNavigate?: (route: PageRoute) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const t = TRANSLATIONS[lang].footer;

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-muted-foreground">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-mono">
          <a
            href="mailto:support@widyara.my.id"
            className="font-semibold text-accent hover:underline"
          >
            Email: support@widyara.my.id
          </a>
          <span>© 2026 widyara.my.id. {t.rights}</span>
          <button
            type="button"
            onClick={() => onNavigate?.("how-it-works")}
            className="hover:text-foreground hover:underline"
          >
            {lang === "id" ? "Cara Kerja" : "How It Works"}
          </button>
          <button
            type="button"
            onClick={() => onNavigate?.("privacy")}
            className="hover:text-foreground hover:underline"
          >
            {lang === "id" ? "Kebijakan Privasi" : "Privacy Policy"}
          </button>

          <button
             type="button"
             onClick={() => onNavigate?.("case-studies")}
             className="hover:text-foreground hover:underline"
          >
            {lang === "id" ? "Studi Kasus" : "Case Studies"}
          </button>
        </div>
      </div>
    </footer>
  );
}
