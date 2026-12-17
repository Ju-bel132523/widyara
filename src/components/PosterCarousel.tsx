import { useEffect, useRef, useState } from "react";
import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";
import { pickImage } from "../data/images";

interface PosterCarouselProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

const SLIDES: { key: string; slug: DemoSlug; id: string; en: string }[] = [
  { key: "kasir-pos", slug: "kasir-pos", id: "Aplikasi Kasir POS", en: "POS Cashier App" },
  { key: "web", slug: "website", id: "Website & Landing Page", en: "Website & Landing Page" },
  { key: "ai-chatbot", slug: "chatbot-cs", id: "AI Chatbot Customer Service", en: "AI Customer Service Chatbot" },
  { key: "ai-leads", slug: "chatbot-leads", id: "AI Chatbot Pencari Leads", en: "AI Lead Generation Chatbot" },
  { key: "klinik", slug: "klinik", id: "Sistem Manajemen Klinik", en: "Clinic Management System" },
  { key: "hris", slug: "hris", id: "HRIS & Absensi Tim", en: "HRIS & Team Attendance" },
  { key: "mini-erp", slug: "erp", id: "Mini ERP Operasional", en: "Operational Mini ERP" },
];

const INTERVAL_MS = 5000;

export function PosterCarousel({ lang, onNavigate }: PosterCarouselProps) {
  const slides = SLIDES.map((s) => ({ ...s, src: pickImage(s.key, undefined, lang) })).filter((s) => s.src);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = slides.length;

  const reduceMotion =
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (paused || reduceMotion || count < 2) return;
    const t = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, INTERVAL_MS);
    return () => window.clearInterval(t);
  }, [paused, reduceMotion, count]);

  if (count === 0) return null;

  const go = (next: number) => setIndex(((next % count) + count) % count);
  const current = slides[Math.min(index, count - 1)];
  const label = lang === "id" ? "Lihat demo →" : "View demo →";

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={lang === "id" ? "Layanan Widyara" : "Widyara services"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        if (touchX.current !== null) {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        }
        touchX.current = null;
        setPaused(false);
      }}
      className="border border-border bg-card"
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => onNavigate("demo", s.slug)}
              aria-label={`${lang === "id" ? s.id : s.en}. ${label}`}
              aria-hidden={i !== index}
              tabIndex={i === index ? 0 : -1}
              className="block w-full shrink-0 bg-muted"
            >
              <img
                src={s.src}
                alt={lang === "id" ? s.id : s.en}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-semibold text-accent">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </p>
          <p className="truncate font-display text-sm font-bold text-foreground">
            {lang === "id" ? current.id : current.en}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label={lang === "id" ? "Sebelumnya" : "Previous"}
            className="flex h-9 w-9 items-center justify-center border border-border text-foreground hover:bg-muted"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label={lang === "id" ? "Berikutnya" : "Next"}
            className="flex h-9 w-9 items-center justify-center border border-border text-foreground hover:bg-muted"
          >
            →
          </button>
        </div>
      </div>

      <div className="flex gap-1.5 border-t border-border px-4 py-3">
        {slides.map((s, i) => (
          <button
            key={s.key}
            type="button"
            onClick={() => go(i)}
            aria-label={`${i + 1}`}
            aria-current={i === index}
            className={`h-1.5 flex-1 transition-colors ${i === index ? "bg-accent" : "bg-border hover:bg-muted-foreground"}`}
          />
        ))}
      </div>
    </div>
  );
}
