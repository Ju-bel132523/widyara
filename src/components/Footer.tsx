import { Lang, TRANSLATIONS } from "../data/i18n";

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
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
        </div>
      </div>
    </footer>
  );
}
