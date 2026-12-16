import { CONTACT_WA, CONTACT_WA_INTL, Lang, TRANSLATIONS } from "../data/i18n";

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const t = TRANSLATIONS[lang].footer;

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-muted-foreground">
        <p>
          <strong className="text-foreground">Widyara Digital Solusindo</strong> — {t.desc}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-mono">
          <a
            href={`https://wa.me/${CONTACT_WA_INTL}`}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-accent hover:underline"
          >
            WhatsApp: {CONTACT_WA}
          </a>
          <span>© 2026 widyara.my.id. {t.rights}</span>
        </div>
      </div>
    </footer>
  );
}
