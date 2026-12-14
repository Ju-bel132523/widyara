import { CONTACT_WA, CONTACT_WA_INTL, Lang, TRANSLATIONS } from "../data/i18n";

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const t = TRANSLATIONS[lang].footer;

  return (
    <footer className="border-t border-border bg-muted">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
        <div>
          <p className="font-medium text-foreground">widyara.my.id</p>
          <p className="mt-1">{t.desc}</p>
        </div>
        <div className="space-y-1 sm:text-right">
          <a
            href={`https://wa.me/${CONTACT_WA_INTL}`}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-accent hover:underline"
          >
            WhatsApp: {CONTACT_WA}
          </a>
          <p className="text-xs text-muted-foreground">© 2026 widyara.my.id. {t.rights}</p>
        </div>
      </div>
    </footer>
  );
}
