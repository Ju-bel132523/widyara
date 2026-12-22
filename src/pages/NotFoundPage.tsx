import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";

interface NotFoundPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

export function NotFoundPage({ lang, onNavigate }: NotFoundPageProps) {
  const copy = {
    id: {
      badge: "Error 404",
      title: "Halaman tidak ditemukan",
      desc: "Alamat yang Anda buka tidak ada atau sudah dipindahkan. Anda bisa kembali ke Beranda atau melihat katalog demo.",
      home: "Ke Beranda",
      demo: "Lihat Katalog Demo",
    },
    en: {
      badge: "Error 404",
      title: "Page not found",
      desc: "The address you opened does not exist or has been moved. You can go back to the Home page or browse the demo catalog.",
      home: "Back to Home",
      demo: "Browse Demo Catalog",
    },
  }[lang];

  return (
    <section className="rounded-lg border border-border bg-card p-7 sm:p-10">
      <span className="inline-block rounded-sm border border-accent/30 bg-mist-blue px-3.5 py-1 text-xs font-medium text-accent font-mono uppercase">
        {copy.badge}
      </span>
      <div className="mt-6 font-mono text-[88px] leading-none font-bold text-accent sm:text-[140px]">
        404
      </div>
      <h1 className="mt-4 text-[25px] leading-[30px] font-bold text-foreground sm:text-[40px] sm:leading-[48px]">
        {copy.title}
      </h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
        {copy.desc}
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onNavigate("home", null)}
          className="rounded-sm bg-accent px-5 py-3 text-sm font-medium text-white transition hover:bg-accent/85"
        >
          {copy.home}
        </button>
        <button
          type="button"
          onClick={() => onNavigate("demo", null)}
          className="rounded-sm border border-border px-5 py-3 text-sm font-medium text-foreground transition hover:border-foreground"
        >
          {copy.demo}
        </button>
      </div>
    </section>
  );
}
