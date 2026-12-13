import { FormEvent, useState } from "react";
import { CONTACT_WA, CONTACT_WA_INTL, Lang } from "../data/i18n";
import { SERVICES } from "../data/services";

interface ContactPageProps {
  lang: Lang;
}

export function ContactPage({ lang }: ContactPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [serviceInterest, setServiceInterest] = useState(SERVICES[0].title[lang]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const copy = {
    id: {
      badge: "Hubungi Kami",
      title: "Konsultasi & Permintaan Proyek",
      subtitle:
        "Kirim detail kebutuhan Anda—data tersimpan ke database D1 atau langsung lanjut ke WhatsApp.",
      nameLabel: "Nama Lengkap *",
      namePlaceholder: "Contoh: Andi Pratama",
      emailLabel: "Email",
      emailPlaceholder: "nama@perusahaan.com",
      waLabel: "Nomor WhatsApp *",
      waPlaceholder: "08xxxxxxxxxx",
      serviceLabel: "Layanan yang Diminati *",
      msgLabel: "Catatan / Kebutuhan Singkat",
      msgPlaceholder: "Ceritakan jenis usaha, fitur yang dibutuhkan, atau target waktu...",
      submitBtn: "Kirim & Simpan ke Database",
      submittingBtn: "Mengirim...",
      directTitle: "Kontak Langsung",
      waCardDesc: "Respon cepat untuk diskusi paket, demo, atau kerja sama.",
      waAction: "Chat Sekarang",
      saveOk: "Terima kasih! Pesan Anda sudah tersimpan ke database.",
      saveErr: "Gagal mengirim pesan. Silakan coba lagi atau hubungi WhatsApp.",
    },
    en: {
      badge: "Get in Touch",
      title: "Project Inquiry & Consultation",
      subtitle:
        "Share your project requirements—submissions are stored in D1 or you can reach out directly on WhatsApp.",
      nameLabel: "Full Name *",
      namePlaceholder: "e.g., Alex Morgan",
      emailLabel: "Email",
      emailPlaceholder: "name@company.com",
      waLabel: "WhatsApp / Phone *",
      waPlaceholder: "+62 or country code number",
      serviceLabel: "Service of Interest *",
      msgLabel: "Project Notes",
      msgPlaceholder: "Tell us about your business, key features, or timeline...",
      submitBtn: "Submit & Save to Database",
      submittingBtn: "Sending...",
      directTitle: "Direct Contact",
      waCardDesc: "Fast response for packages, custom demos, and project inquiries.",
      waAction: "Chat on WhatsApp",
      saveOk: "Thank you! Your inquiry has been saved to the database.",
      saveErr: "Failed to submit inquiry. Please retry or contact via WhatsApp.",
    },
  }[lang];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          whatsapp,
          service_interest: serviceInterest,
          message,
        }),
      });
      const data = (await res.json()) as { success?: boolean; message?: string };

      if (res.ok && data.success) {
        setStatus({ type: "ok", text: copy.saveOk });
        setName("");
        setEmail("");
        setWhatsapp("");
        setMessage("");
      } else {
        setStatus({ type: "err", text: data.message || copy.saveErr });
      }
    } catch {
      setStatus({ type: "err", text: copy.saveErr });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-9 lg:col-span-2">
        <span className="inline-block rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800">
          {copy.badge}
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          {copy.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{copy.subtitle}</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-800">
                {copy.nameLabel}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={copy.namePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800">
                {copy.waLabel}
              </label>
              <input
                type="text"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder={copy.waPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-800">
                {copy.emailLabel}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={copy.emailPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800">
                {copy.serviceLabel}
              </label>
              <select
                value={serviceInterest}
                onChange={(e) => setServiceInterest(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
              >
                {SERVICES.map((srv) => (
                  <option key={srv.slug} value={srv.title[lang]}>
                    {srv.title[lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800">
              {copy.msgLabel}
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={copy.msgPlaceholder}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
            />
          </div>

          {status && (
            <div
              className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                status.type === "ok"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-rose-200 bg-rose-50 text-rose-800"
              }`}
            >
              {status.text}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-gradient-to-r from-blue-700 via-teal-600 to-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-sm disabled:opacity-60"
          >
            {submitting ? copy.submittingBtn : copy.submitBtn}
          </button>
        </form>
      </section>

      <aside className="space-y-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">{copy.directTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {copy.waCardDesc}
          </p>

          <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              WhatsApp
            </p>
            <p className="mt-1 text-base font-bold text-slate-900">{CONTACT_WA}</p>
          </div>

          <a
            href={`https://wa.me/${CONTACT_WA_INTL}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex w-full items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-gradient-to-r hover:from-blue-700 hover:to-emerald-600"
          >
            {copy.waAction}
          </a>
        </div>
      </aside>
    </div>
  );
              }
