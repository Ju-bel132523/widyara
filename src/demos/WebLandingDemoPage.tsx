import { useState } from "react";
import { DemoSlug, PageRoute } from "../App";
import { CONTACT_WA_INTL, Lang } from "../data/i18n";

interface WebLandingDemoPageProps {
  mode: "website" | "landing-page";
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

export function WebLandingDemoPage({ mode, lang, onNavigate }: WebLandingDemoPageProps) {
  const [selectedTier, setSelectedTier] = useState<"starter" | "growth" | "custom">("growth");
  const [includeBilingual, setIncludeBilingual] = useState(true);
  const [includeLeadForm, setIncludeLeadForm] = useState(true);

  const isWebsite = mode === "website";

  const basePriceMap = {
    starter: 1500000,
    growth: 3200000,
    custom: 5500000,
  };

  const estimatedPrice =
    basePriceMap[selectedTier] +
    (includeBilingual ? 500000 : 0) +
    (includeLeadForm ? 450000 : 0);

  const formatRp = (val: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val);

  const copy = {
    id: {
      backHub: "← Kembali ke Katalog Demo",
      badge: isWebsite
        ? "Demo Web Development • /demo/website"
        : "Demo Landing Page • /demo/landing-page",
      title: isWebsite
        ? "Simulasi Website Profil & Katalog Multipage"
        : "Simulasi Landing Page Fokus Konversi & Kampanye",
      subtitle: isWebsite
        ? "Uji struktur halaman profil usaha, katalog layanan, dan kesiapan arsitektur multipage."
        : "Uji alur penawaran satu halaman, paket pilihan, dan simulasi estimasi biaya proyek.",
      simTitle: "Simulator Konfigurasi & Estimasi",
      tierLabel: "Pilih Paket",
      tiers: {
        starter: "Paket Ringkas",
        growth: "Paket Bisnis",
        custom: "Paket Kustom",
      },
      optLang: "Dukungan Dwibahasa (ID | EN)",
      optForm: "Formulir Leads Terhubung Database D1",
      estLabel: "Perkiraan Estimasi Awal",
      estNote: "Angka ilustrasi simulasi — disesuaikan detail fitur & aset klien.",
      previewTitle: "Pratinjau Struktur Halaman",
      previewItems: isWebsite
        ? [
            "Navbar multipage + sakelar bahasa ID | EN",
            "Hero bisnis dengan CTA jelas ke demo & WhatsApp",
            "Halaman layanan terpisah & halaman kontak tersimpan ke D1",
          ]
        : [
            "Headline nilai utama + pemicu aksi cepat",
            "Perbandingan paket / manfaat terukur",
            "CTA langsung ke formulir lead atau WhatsApp",
          ],
      goContact: "Pesan Paket Ini via Kontak",
      waBtn: "Diskusi via WhatsApp",
    },
    en: {
      backHub: "← Back to Demo Catalog",
      badge: isWebsite
        ? "Web Development Demo • /demo/website"
        : "Landing Page Demo • /demo/landing-page",
      title: isWebsite
        ? "Multipage Company Profile & Catalog Simulation"
        : "Conversion-Focused Campaign Landing Page Simulation",
      subtitle: isWebsite
        ? "Preview business profile sections, service catalogs, and multipage navigation."
        : "Test a focused single-page flow, tier selection, and interactive scope estimate.",
      simTitle: "Scope & Estimate Simulator",
      tierLabel: "Select Tier",
      tiers: {
        starter: "Starter Tier",
        growth: "Business Tier",
        custom: "Custom Tier",
      },
      optLang: "Bilingual Support (ID | EN)",
      optForm: "D1-Connected Lead Capture Form",
      estLabel: "Estimated Starting Range",
      estNote: "Illustrative simulation figure — refined once exact scope is confirmed.",
      previewTitle: "Page Blueprint Preview",
      previewItems: isWebsite
        ? [
            "Multipage header + ID | EN language switcher",
            "Business hero with clear demo & WhatsApp CTAs",
            "Dedicated services & contact routes backed by D1",
          ]
        : [
            "Value proposition hero + immediate action trigger",
            "Clear package & outcome breakdown",
            "Direct route to lead form or WhatsApp chat",
          ],
      goContact: "Request This via Contact Form",
      waBtn: "Chat on WhatsApp",
    },
  }[lang];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate("demo", null)}
          className="rounded-sm border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/90 transition hover:border-foreground"
        >
          {copy.backHub}
        </button>

        <span className="rounded-sm border border-accent/30 bg-mist-blue px-3.5 py-1 text-xs font-medium text-accent font-mono uppercase">
          {copy.badge}
        </span>
      </div>

      <section className="rounded-lg border border-border bg-card p-7 sm:p-9">
        <h1 className="text-[25px] leading-[30px] font-bold text-foreground">{copy.title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {copy.subtitle}
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="space-y-5 rounded-lg border border-border bg-card p-6 lg:col-span-2">
          <h2 className="text-xl font-bold text-foreground">{copy.simTitle}</h2>

          <div>
            <p className="text-xs font-medium text-muted-foreground">
              {copy.tierLabel}
            </p>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
              {(["starter", "growth", "custom"] as const).map((tierKey) => (
                <button
                  key={tierKey}
                  type="button"
                  onClick={() => setSelectedTier(tierKey)}
                  className={`rounded-lg border p-4 text-left transition ${
                    selectedTier === tierKey
                      ? "border-accent bg-accent/10 ring-1 ring-accent"
                      : "border-border bg-card hover:border-muted-foreground"
                  }`}
                >
                  <p className="text-sm font-medium text-foreground">{copy.tiers[tierKey]}</p>
                  <p className="mt-1 text-xs font-medium text-accent">
                    {formatRp(basePriceMap[tierKey])}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-border pt-4">
            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-border p-3.5 text-sm">
              <span className="font-medium text-foreground">{copy.optLang}</span>
              <input
                type="checkbox"
                checked={includeBilingual}
                onChange={(e) => setIncludeBilingual(e.target.checked)}
                className="h-4 w-4 accent-accent"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-border p-3.5 text-sm">
              <span className="font-medium text-foreground">{copy.optForm}</span>
              <input
                type="checkbox"
                checked={includeLeadForm}
                onChange={(e) => setIncludeLeadForm(e.target.checked)}
                className="h-4 w-4 accent-accent"
              />
            </label>
          </div>

          <div className="rounded-lg border border-border bg-muted p-5">
            <p className="text-xs font-medium text-muted-foreground">
              {copy.estLabel}
            </p>
            <p className="mt-1 text-2xl font-medium text-foreground">
              {formatRp(estimatedPrice)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{copy.estNote}</p>
          </div>
        </section>

        <aside className="flex flex-col justify-between rounded-lg border border-border bg-card p-6">
          <div>
            <h2 className="text-lg font-bold text-foreground">{copy.previewTitle}</h2>
            <ul className="mt-4 space-y-3 text-sm text-foreground/90">
              {copy.previewItems.map((item) => (
                <li
                  key={item}
                  className="rounded-sm border border-border bg-muted p-3"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={() => onNavigate("contact", null)}
              className="w-full rounded-sm btn-primary px-4 py-3 text-sm font-medium text-white transition"
            >
              {copy.goContact}
            </button>
            <a
              href={`https://wa.me/${CONTACT_WA_INTL}`}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center rounded-sm border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-accent hover:text-foreground"
            >
              {copy.waBtn}
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
