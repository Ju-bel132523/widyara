import { PageRoute } from "../components/Navbar";
import { Lang } from "../data/i18n";

interface HowItWorksPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: null) => void;
}

export function HowItWorksPage({ lang, onNavigate }: HowItWorksPageProps) {
  const copy = {
    id: {
      badge: "Alur Kerja",
      title: "Cara Kami Bekerja",
      subtitle:
        "Proses yang jelas dari konsultasi awal sampai sistem siap dipakai. Tanpa kejutan, tanpa istilah teknis yang bikin bingung.",
      back: "← Kembali ke Beranda",
      ctaTitle: "Siap diskusi kebutuhan Anda?",
      ctaDesc:
        "Ceritakan jenis usaha dan masalah yang ingin diselesaikan. Kami bantu petakan solusi yang paling pas, tanpa biaya konsultasi.",
      ctaBtn: "Mulai Konsultasi",
      ctaBtnSecondary: "Lihat Katalog Demo",
      steps: [
        {
          num: "01",
          title: "Konsultasi Kebutuhan",
          desc: "Kita ngobrol santai soal jenis usaha, alur kerja saat ini, dan masalah yang paling mengganggu. Bisa lewat WhatsApp, email, atau formulir kontak. Gratis, tanpa komitmen.",
        },
        {
          num: "02",
          title: "Penawaran & Ruang Lingkup",
          desc: "Kami susun daftar fitur, alur kerja yang diusulkan, estimasi waktu, dan biaya. Semua tertulis jelas sebelum ada pekerjaan dimulai, jadi Anda tahu persis apa yang akan didapat.",
        },
        {
          num: "03",
          title: "Pengembangan Bertahap",
          desc: "Sistem dibangun dalam tahap-tahap kecil yang bisa Anda lihat perkembangannya. Bantuan AI mempercepat penulisan kode, tapi setiap fitur tetap diuji manual sebelum masuk ke tahap berikutnya.",
        },
        {
          num: "04",
          title: "Demo & Revisi",
          desc: "Sebelum serah terima, Anda mendapat akses ke versi demo untuk dicoba sendiri. Masukan dan revisi dikerjakan di tahap ini sampai sistem sesuai dengan alur kerja nyata usaha Anda.",
        },
        {
          num: "05",
          title: "Serah Terima & Pendampingan",
          desc: "Sistem dipindahkan ke akun dan domain Anda, lengkap dengan panduan singkat pemakaian. Setelah aktif, kami tetap bisa dihubungi untuk pertanyaan atau penyesuaian kecil.",
        },
      ],
    },
    en: {
      badge: "Workflow",
      title: "How We Work",
      subtitle:
        "A clear process from the first conversation to a ready-to-use system. No surprises, no confusing technical jargon.",
      back: "← Back to Home",
      ctaTitle: "Ready to discuss your needs?",
      ctaDesc:
        "Tell us about your business and the problem you want to solve. We will help map the right solution, free of charge.",
      ctaBtn: "Start a Consultation",
      ctaBtnSecondary: "Browse Demo Catalog",
      steps: [
        {
          num: "01",
          title: "Discovery Call",
          desc: "We talk casually about your business, current workflow, and the biggest pain points. Reach us via WhatsApp, email, or the contact form. Free and with no commitment.",
        },
        {
          num: "02",
          title: "Proposal & Scope",
          desc: "We prepare a clear list of features, proposed workflow, estimated timeline, and cost. Everything is written down before work starts, so you know exactly what you are getting.",
        },
        {
          num: "03",
          title: "Iterative Development",
          desc: "The system is built in small milestones you can follow as they progress. AI assistance speeds up coding, but every feature is still manually tested before moving to the next stage.",
        },
        {
          num: "04",
          title: "Demo & Revisions",
          desc: "Before handover, you get access to a live demo to try yourself. Feedback and revisions happen here until the system matches your real business workflow.",
        },
        {
          num: "05",
          title: "Handover & Support",
          desc: "The system is moved to your own account and domain, along with a short usage guide. After launch, we remain reachable for questions or small adjustments.",
        },
      ],
    },
  }[lang];

  return (
    <div className="space-y-9">
      <button
        type="button"
        onClick={() => onNavigate("home")}
        className="rounded-sm border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/90 transition hover:border-foreground"
      >
        {copy.back}
      </button>

      <section className="rounded-lg border border-border bg-card p-7 sm:p-10">
        <span className="inline-block rounded-sm border border-accent/30 bg-mist-blue px-3.5 py-1 text-xs font-medium text-accent font-mono uppercase">
          {copy.badge}
        </span>
        <h1 className="mt-4 text-[25px] leading-[30px] font-bold text-foreground sm:text-[40px] sm:leading-[48px]">
          {copy.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          {copy.subtitle}
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {copy.steps.map((step) => (
          <div
            key={step.num}
            className="rounded-lg border border-border bg-card p-6 transition hover:border-accent"
          >
            <span className="font-mono text-xs font-semibold text-accent">
              {step.num}
            </span>
            <h2 className="mt-2 text-lg font-bold text-foreground">
              {step.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {step.desc}
            </p>
          </div>
        ))}
      </section>

      <section className="rounded-lg border border-border bg-card p-7 sm:p-10">
        <h2 className="text-2xl font-bold text-foreground">{copy.ctaTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          {copy.ctaDesc}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="rounded-sm bg-accent px-5 py-3 text-sm font-medium text-white transition hover:bg-accent/85"
          >
            {copy.ctaBtn}
          </button>
          <button
            type="button"
            onClick={() => onNavigate("demo")}
            className="rounded-sm border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition hover:border-accent"
          >
            {copy.ctaBtnSecondary}
          </button>
        </div>
      </section>
    </div>
  );
}
