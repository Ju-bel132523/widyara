import { FormEvent, useState } from "react";
import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";

interface ContactPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

const CONTACT_EMAIL = "support@widyara.my.id";

const MAIL_CONFIG = {
  id: {
    subject: "Konsultasi Sistem / Website - Widyara",
    body: [
      "Halo Tim Widyara,",
      "",
      "Saya ingin berdiskusi mengenai kebutuhan berikut:",
      "- Layanan (POS / HRIS / Klinik / Website / Chatbot):",
      "- Ringkasan alur kerja saat ini:",
      "- Perkiraan timeline:",
    ].join("\n"),
  },
  en: {
    subject: "System / Website Inquiry - Widyara",
    body: [
      "Hi Widyara Team,",
      "",
      "I would like to discuss the following requirements:",
      "- Service (POS / HRIS / Clinic / Website / Chatbot):",
      "- Current workflow summary:",
      "- Target timeline:",
    ].join("\n"),
  },
} as const;

export function ContactPage({ lang, onNavigate }: ContactPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("POS Cashier System");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const activeMail = MAIL_CONFIG[lang];
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    activeMail.subject
  )}&body=${encodeURIComponent(activeMail.body)}`;

  const copy = {
    id: {
      badge: "Kontak & Diskusi Proyek",
      title: "Hubungi kami lewat email untuk kebutuhan sistem dan web Anda.",
      desc: "Kirimkan ringkasan alur kerja, sistem operasional, atau kebutuhan website Anda ke email resmi kami. Pesan masuk akan diteruskan dan dipantau langsung di kotak masuk tim.",
      emailLabel: "Alamat Email Kontak Utama",
      emailHint:
        "Email masuk ke alamat ini diteruskan otomatis ke kotak masuk Gmail kami.",
      openMail: "Buka Aplikasi Email",
      copyEmail: "Salin Alamat",
      copiedText: "Tersalin",
      formTitle: "Kirim Ringkasan Kebutuhan",
      formDesc:
        "Isi detail singkat di bawah ini agar pesan tercatat sekaligus memudahkan kami menindaklanjuti.",
      nameLabel: "Nama Lengkap",
      namePlaceholder: "Contoh: Budi Santoso",
      emailInputLabel: "Email Balasan Anda",
      emailPlaceholder: "nama@perusahaan.com",
      serviceLabel: "Topik / Layanan",
      messageLabel: "Ringkasan Kebutuhan",
      messagePlaceholder:
        "Ceritakan proses kerja saat ini, jumlah cabang/pengguna, atau target peluncuran...",
      submitBtn: "Kirim Pesan",
      submittingBtn: "Mengirim...",
      successMsg:
        "Pesan Anda sudah tercatat. Anda juga bisa mengirim lampiran atau detail tambahan langsung ke support@widyara.my.id.",
      errorMsg:
        "Pengiriman formulir sedang mengalami kendala. Silakan kirim langsung ke support@widyara.my.id.",
      services: [
        "POS Cashier System",
        "HRIS & Team Attendance",
        "Clinic Management System",
        "Website & Landing Page",
        "AI CS & Lead Chatbots",
      ],
      backServices: "Lihat Layanan",
    },
    en: {
      badge: "Contact & Project Inquiry",
      title: "Reach out by email for your operational system or web needs.",
      desc: "Send a short overview of your workflow, operational system, or website goals to our official contact address. Incoming messages are routed directly to our inbox for review.",
      emailLabel: "Primary Contact Email",
      emailHint: "Messages sent to this address are forwarded to our Gmail inbox.",
      openMail: "Open Mail App",
      copyEmail: "Copy Address",
      copiedText: "Copied",
      formTitle: "Send a Project Brief",
      formDesc:
        "Share your requirements below so we can log your inquiry and follow up clearly.",
      nameLabel: "Full Name",
      namePlaceholder: "Example: Budi Santoso",
      emailInputLabel: "Your Reply Email",
      emailPlaceholder: "name@company.com",
      serviceLabel: "Topic / Service",
      messageLabel: "Project Summary",
      messagePlaceholder:
        "Share your current workflow, team or outlet count, and target timeline...",
      submitBtn: "Send Message",
      submittingBtn: "Sending...",
      successMsg:
        "Your inquiry has been recorded. You can also email details or attachments directly to support@widyara.my.id.",
      errorMsg:
        "Submitting the form ran into an issue. Please email support@widyara.my.id directly.",
      services: [
        "POS Cashier System",
        "HRIS & Team Attendance",
        "Clinic Management System",
        "Website & Landing Page",
        "AI CS & Lead Chatbots",
      ],
      backServices: "View Services",
    },
  }[lang];

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatus("idle");
    setFeedback("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          service,
          message,
          contactTarget: CONTACT_EMAIL,
          lang,
        }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setFeedback(copy.successMsg);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(copy.errorMsg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-10">
        <span className="inline-flex rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800">
          {copy.badge}
        </span>

        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {copy.title}
        </h1>

        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          {copy.desc}
        </p>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {copy.emailLabel}
          </div>
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
            <a
              href={mailtoHref}
              className="text-lg font-bold text-teal-700 underline-offset-4 hover:underline sm:text-xl"
            >
              {CONTACT_EMAIL}
            </a>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={mailtoHref}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-700 sm:text-sm"
              >
                {copy.openMail}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-900 sm:text-sm"
              >
                {copied ? copy.copiedText : copy.copyEmail}
              </button>
            </div>
          </div>
          <p className="mt-2 text-xs text-slate-500">{copy.emailHint}</p>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{copy.formTitle}</h2>
            <p className="mt-1 text-sm text-slate-600">{copy.formDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("services", null)}
            className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-900"
          >
            {copy.backServices}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-800">
                {copy.nameLabel}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={copy.namePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-800">
                {copy.emailInputLabel}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={copy.emailPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-800">
              {copy.serviceLabel}
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600"
            >
              {copy.services.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-800">
              {copy.messageLabel}
            </label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={copy.messagePlaceholder}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600"
            />
          </div>

          {status !== "idle" && (
            <div
              className={`rounded-xl border px-4 py-3 text-sm ${
                status === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-rose-200 bg-rose-50 text-rose-900"
              }`}
            >
              {feedback}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-gradient-to-r from-blue-700 via-teal-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:opacity-95 disabled:opacity-60"
          >
            {submitting ? copy.submittingBtn : copy.submitBtn}
          </button>
        </form>
      </section>
    </div>
  );
}
