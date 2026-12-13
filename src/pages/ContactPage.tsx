import { FormEvent, useState } from "react";
import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";

interface ContactPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

interface ChatTurn {
  role: "user" | "assistant";
  text: string;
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
      "- Ringkasan alur kerja saat ini: (harap diisi sesuai kebutuhan Anda)",
      "- Perkiraan timeline (target mulai pakai / estimasi waktu pengerjaan):",
      "",
      "Terima kasih",
    ].join("\n"),
  },
  en: {
    subject: "System / Website Inquiry - Widyara",
    body: [
      "Hi Widyara Team,",
      "",
      "I would like to discuss the following requirements:",
      "- Service (POS / HRIS / Clinic / Website / Chatbot):",
      "- Current workflow summary: (please fill in based on your needs)",
      "- Estimated timeline (target launch / expected timeframe):",
      "",
      "Thank you",
    ].join("\n"),
  },
} as const;

function getLocalAiReply(
  question: string,
  service: string,
  lang: Lang
): string {
  const q = question.toLowerCase();
  const s = service.toLowerCase();

  const isPriceOrTimeline =
    q.includes("harga") ||
    q.includes("biaya") ||
    q.includes("estimasi") ||
    q.includes("berapa") ||
    q.includes("timeline") ||
    q.includes("waktu") ||
    q.includes("lama") ||
    q.includes("price") ||
    q.includes("cost");

  if (lang === "en") {
    if (isPriceOrTimeline) {
      return `Pricing and timeline for ${service} depend on workflow scope, number of outlets/users, and custom features. Share your current process in the Project Summary below or email support@widyara.my.id for a tailored estimate.`;
    }
    if (q.includes("pos") || q.includes("cashier") || s.includes("pos")) {
      return "POS Cashier System covers sales checkout, item/stock tracking, shift/daily summaries, and operational reports. Note your outlet count and key workflows in the Project Summary below.";
    }
    if (q.includes("hris") || q.includes("attendance") || s.includes("hris")) {
      return "HRIS & Team Attendance helps organize employee records, work shifts, attendance logs, and leave/recap flows. Add your team size and attendance rules in the Project Summary below.";
    }
    if (q.includes("clinic") || q.includes("patient") || s.includes("clinic")) {
      return "Clinic Management System supports patient registration, visit queue/flow, and clinic records tailored to your practice. Share your clinic flow in the Project Summary below.";
    }
    if (q.includes("web") || q.includes("landing") || s.includes("website")) {
      return "Website & Landing Page focuses on fast, responsive pages to present your services or products and capture leads clearly. Share your target pages and goals in the Project Summary below.";
    }
    if (q.includes("chat") || q.includes("bot") || s.includes("chatbot")) {
      return "AI CS & Lead Chatbots can answer common visitor questions and guide inquiries toward your contact flow. Share what questions your bot should handle in the Project Summary below.";
    }
    return `For ${service}, we can tailor the system to your daily operations. Write down your main workflow and target timeline in the Project Summary below, or email support@widyara.my.id.`;
  }

  if (isPriceOrTimeline) {
    return `Estimasi biaya dan timeline (target mulai pakai / lama pengerjaan) untuk ${service} menyesuaikan alur kerja, jumlah cabang/pengguna, serta fitur kustom yang dibutuhkan. Tuliskan gambaran proses kerja Anda di Ringkasan Kebutuhan di bawah atau kirim email ke support@widyara.my.id.`;
  }
  if (
    q.includes("pos") ||
    q.includes("kasir") ||
    q.includes("stok") ||
    s.includes("pos")
  ) {
    return "POS Cashier System membantu pencatatan transaksi kasir, stok barang, alur shift/harian, serta rekap laporan operasional. Tuliskan jumlah cabang dan kebutuhan kasir Anda di Ringkasan Kebutuhan di bawah.";
  }
  if (
    q.includes("hris") ||
    q.includes("absen") ||
    q.includes("karyawan") ||
    q.includes("shift") ||
    s.includes("hris")
  ) {
    return "HRIS & Team Attendance membantu pengelolaan data tim, jadwal/shift kerja, pencatatan kehadiran, dan rekap absensi. Tuliskan jumlah karyawan dan aturan jam kerja di Ringkasan Kebutuhan di bawah.";
  }
  if (
    q.includes("klinik") ||
    q.includes("pasien") ||
    q.includes("antrean") ||
    s.includes("clinic")
  ) {
    return "Clinic Management System membantu alur pendaftaran pasien, antrean kunjungan, dan pencatatan operasional klinik sesuai kebutuhan praktik. Tuliskan alur klinik Anda di Ringkasan Kebutuhan di bawah.";
  }
  if (
    q.includes("web") ||
    q.includes("landing") ||
    q.includes("profil") ||
    s.includes("website")
  ) {
    return "Website & Landing Page difokuskan pada tampilan yang rapi, responsif, dan jelas untuk menampilkan layanan serta menjaring prospek. Tuliskan halaman/fitur yang diinginkan di Ringkasan Kebutuhan di bawah.";
  }
  if (
    q.includes("chat") ||
    q.includes("bot") ||
    q.includes("ai") ||
    s.includes("chatbot")
  ) {
    return "AI CS & Lead Chatbots membantu menjawab pertanyaan umum pengunjung dan mengarahkan calon klien ke alur kontak/lead. Tuliskan contoh pertanyaan utama yang ingin ditangani di Ringkasan Kebutuhan di bawah.";
  }
  return `Untuk kebutuhan ${service}, alurnya bisa disesuaikan dengan operasional harian Anda. Silakan tulis poin kebutuhan utama dan perkiraan timeline di kolom Ringkasan Kebutuhan di bawah atau hubungi support@widyara.my.id.`;
}

export function ContactPage({ lang, onNavigate }: ContactPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("POS Cashier System");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiMessages, setAiMessages] = useState<ChatTurn[]>([
    {
      role: "assistant",
      text:
        lang === "id"
          ? "Halo! Tanyakan dulu fitur POS, HRIS, klinik, website, atau chatbot sebelum mengisi ringkasan proyek."
          : "Hi! Ask about POS, HRIS, clinic systems, websites, or chatbots before filling out your brief.",
    },
  ]);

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
      aiNoteTitle: "Mau tanya AI?",
      aiNoteDesc:
        "Cek gambaran fitur atau estimasi singkat sebelum mengisi form.",
      aiOpenBtn: "Tanya AI",
      aiCloseBtn: "Tutup AI",
      aiPlaceholder: "Contoh: Bisa rekap stok kasir dan absensi shift?",
      aiSendBtn: "Kirim",
      aiApplyBtn: "Masukkan ke Ringkasan Kebutuhan",
      nameLabel: "Nama Lengkap",
      namePlaceholder: "Contoh: Budi Santoso",
      emailInputLabel: "Email Balasan Anda",
      emailPlaceholder: "nama@perusahaan.com",
      serviceLabel: "Topik / Layanan",
      messageLabel: "Ringkasan Kebutuhan",
      messagePlaceholder:
        "Ceritakan proses kerja saat ini, jumlah cabang/pengguna, atau perkiraan timeline...",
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
      aiNoteTitle: "Want to ask AI?",
      aiNoteDesc:
        "Check feature fit or rough scope ideas before filling out the form.",
      aiOpenBtn: "Ask AI",
      aiCloseBtn: "Close AI",
      aiPlaceholder: "Example: Can it track cashier stock and shift attendance?",
      aiSendBtn: "Send",
      aiApplyBtn: "Copy to Project Summary",
      nameLabel: "Full Name",
      namePlaceholder: "Example: Budi Santoso",
      emailInputLabel: "Your Reply Email",
      emailPlaceholder: "name@company.com",
      serviceLabel: "Topic / Service",
      messageLabel: "Project Summary",
      messagePlaceholder:
        "Share your current workflow, team or outlet count, and estimated timeline...",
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

  function handleAskAi() {
    const prompt = aiInput.trim();
    if (!prompt) return;

    const reply = getLocalAiReply(prompt, service, lang);
    setAiMessages((prev) => [
      ...prev,
      { role: "user", text: prompt },
      { role: "assistant", text: reply },
    ]);
    setAiInput("");
  }

  function handleApplyAiToSummary(text: string) {
    setMessage((prev) => (prev.trim() ? `${prev.trim()}\n\n${text}` : text));
    setAiOpen(false);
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

        <div className="mt-6 rounded-2xl border border-teal-200/80 bg-teal-50/70 px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs sm:text-sm">
              <span className="font-semibold text-teal-900">
                {copy.aiNoteTitle}
              </span>{" "}
              <span className="text-slate-600">{copy.aiNoteDesc}</span>
            </div>
            <button
              type="button"
              onClick={() => setAiOpen((prev) => !prev)}
              className="rounded-xl bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-800"
            >
              {aiOpen ? copy.aiCloseBtn : copy.aiOpenBtn}
            </button>
          </div>

          {aiOpen && (
            <div className="mt-3.5 space-y-3 rounded-xl border border-slate-200 bg-white p-3.5">
              <div className="max-h-52 space-y-2 overflow-y-auto pr-1">
                {aiMessages.map((item, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                      item.role === "user"
                        ? "ml-6 bg-slate-900 text-white"
                        : "mr-4 border border-slate-200 bg-slate-50 text-slate-800"
                    }`}
                  >
                    <div>{item.text}</div>
                    {item.role === "assistant" && idx > 0 && (
                      <button
                        type="button"
                        onClick={() => handleApplyAiToSummary(item.text)}
                        className="mt-2 text-xs font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-900"
                      >
                        {copy.aiApplyBtn}
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAskAi();
                    }
                  }}
                  placeholder={copy.aiPlaceholder}
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs text-slate-900 outline-none focus:border-teal-600 sm:text-sm"
                />
                <button
                  type="button"
                  onClick={handleAskAi}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-700 sm:text-sm"
                >
                  {copy.aiSendBtn}
                </button>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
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
