import { FormEvent, useEffect, useState } from "react";
import { DemoSlug, PageRoute } from "../App";
import { CONTACT_WA, CONTACT_WA_INTL, Lang } from "../data/i18n";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
}

interface ChatbotDemoPageProps {
  mode: "chatbot-cs" | "chatbot-leads";
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

export function ChatbotDemoPage({ mode, lang, onNavigate }: ChatbotDemoPageProps) {
  const isLeads = mode === "chatbot-leads";

  const copy = {
    id: {
      backHub: "← Kembali ke Katalog Demo",
      badge: isLeads
        ? "Demo AI Chatbot Pencari Leads • /demo/chatbot-leads"
        : "Demo AI Chatbot Customer Service • /demo/chatbot-cs",
      title: isLeads
        ? "Simulasi Chatbot Kualifikasi & Penangkap Leads"
        : "Simulasi Chatbot Customer Service 24/7",
      subtitle: isLeads
        ? "Uji alur tanya kebutuhan calon klien lalu simpan data prospek langsung ke database D1."
        : "Uji balasan otomatis untuk jam operasional, layanan, dan eskalasi ke WhatsApp admin.",
      welcome: isLeads
        ? "Halo! Saya asisten pencari leads. Layanan apa yang sedang Anda cari (POS, Website, Chatbot, Klinik, atau HRIS)?"
        : "Halo! Ada yang bisa saya bantu terkait layanan widyara.my.id atau jadwal konsultasi?",
      quickPrompts: isLeads
        ? [
            "Saya butuh aplikasi kasir POS untuk toko",
            "Tertarik buat website + chatbot",
            "Bagaimana cara mulai konsultasi?",
          ]
        : [
            "Apa saja layanan yang tersedia?",
            "Berapa nomor WhatsApp admin?",
            "Bagaimana cara coba demo?",
          ],
      inputPlaceholder: "Ketik pesan uji coba...",
      sendBtn: "Kirim",
      leadBoxTitle: "Simpan Lead ke Database D1",
      leadBoxDesc: "Simulasikan prospek yang masuk dari percakapan chat ke tabel leads.",
      namePh: "Nama calon klien",
      waPh: "Nomor WhatsApp",
      needPh: "Kebutuhan (mis. Kasir POS / Chatbot)",
      saveLeadBtn: "Simpan Lead ke D1",
      savingLead: "Menyimpan...",
      leadSavedOk: "Lead berhasil disimpan ke database D1!",
      leadSavedErr: "Gagal menyimpan lead. Cek koneksi API /api/leads.",
      waHandover: `Lanjut Chat WhatsApp (${CONTACT_WA})`,
      goContact: "Buka Halaman Kontak Penuh",
    },
    en: {
      backHub: "← Back to Demo Catalog",
      badge: isLeads
        ? "AI Lead Generation Chatbot Demo • /demo/chatbot-leads"
        : "AI Customer Service Chatbot Demo • /demo/chatbot-cs",
      title: isLeads
        ? "Lead Qualification & Capture Chatbot Simulation"
        : "24/7 Customer Service Chatbot Simulation",
      subtitle: isLeads
        ? "Test prospect qualification prompts and save qualified leads directly to D1."
        : "Test automated replies for services, demo access, and WhatsApp handover.",
      welcome: isLeads
        ? "Hi! I'm the lead assistant. Which solution are you exploring (POS, Website, Chatbot, Clinic, or HRIS)?"
        : "Hi! How can I help with widyara.my.id services or a project consultation?",
      quickPrompts: isLeads
        ? [
            "I need a POS system for my store",
            "Looking for a website + chatbot",
            "How do we start a project?",
          ]
        : [
            "What services do you offer?",
            "What is your WhatsApp number?",
            "How do I try the interactive demos?",
          ],
      inputPlaceholder: "Type a test message...",
      sendBtn: "Send",
      leadBoxTitle: "Save Lead to D1 Database",
      leadBoxDesc: "Simulate capturing a chat prospect into the D1 leads table.",
      namePh: "Prospect name",
      waPh: "WhatsApp / phone number",
      needPh: "Interest (e.g. POS / Chatbot)",
      saveLeadBtn: "Save Lead to D1",
      savingLead: "Saving...",
      leadSavedOk: "Lead saved to D1 database!",
      leadSavedErr: "Could not save lead. Check /api/leads.",
      waHandover: `Handover to WhatsApp (${CONTACT_WA})`,
      goContact: "Open Full Contact Page",
    },
  }[lang];

  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "init-1", sender: "bot", text: copy.welcome },
  ]);
  const [input, setInput] = useState("");

  const [leadName, setLeadName] = useState("");
  const [leadWa, setLeadWa] = useState("");
  const [leadNeed, setLeadNeed] = useState(isLeads ? "AI Chatbot Pencari Leads" : "AI Chatbot CS");
  const [savingLead, setSavingLead] = useState(false);
  const [leadStatus, setLeadStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    setMessages([{ id: `reset-${mode}-${lang}`, sender: "bot", text: copy.welcome }]);
    setLeadNeed(isLeads ? "AI Chatbot Pencari Leads" : "AI Chatbot CS");
    setLeadStatus(null);
  }, [mode, lang, isLeads, copy.welcome]);

  const replyForPrompt = (rawText: string): string => {
    const q = rawText.toLowerCase();
    if (isLeads) {
      if (q.includes("pos") || q.includes("kasir")) {
        return lang === "id"
          ? "Bagus! Kasir POS mendukung keranjang, metode bayar, dan update stok. Silakan isi nama & nomor WhatsApp di panel kanan agar tim bisa menghubungi Anda."
          : "Great! Our POS covers cart, payments, and stock updates. Enter your name & WhatsApp on the right so we can follow up.";
      }
      return lang === "id"
        ? "Siap, kebutuhan tersebut bisa disesuaikan. Boleh tulis nama dan nomor WhatsApp Anda di formulir lead di samping untuk dikirim ke D1?"
        : "Got it, we can tailor that setup. Feel free to leave your name and WhatsApp in the lead box beside the chat to save it to D1.";
    }

    if (q.includes("whatsapp") || q.includes("wa") || q.includes("kontak") || q.includes("number")) {
      return lang === "id"
        ? `Anda bisa langsung menghubungi WhatsApp resmi kami di ${CONTACT_WA} atau klik tombol handover di bawah.`
        : `You can reach our WhatsApp directly at ${CONTACT_WA} or use the handover button below.`;
    }
    if (q.includes("demo") || q.includes("coba") || q.includes("try")) {
      return lang === "id"
        ? "Anda bisa kembali ke Katalog Demo lalu membuka /demo/kasir-pos (login demo / demo), /demo/website, atau /demo/klinik."
        : "Head back to Demo Catalog to test /demo/kasir-pos (login demo / demo), /demo/website, or /demo/klinik.";
    }
    return lang === "id"
      ? "Kami menyediakan Web Development, Landing Page, AI Chatbot CS & Leads, Kasir POS, Sistem Klinik, dan HRIS berbasis Cloudflare + D1."
      : "We build Websites, Landing Pages, CS & Lead Chatbots, POS, Clinic Systems, and HRIS on Cloudflare + D1.";
  };

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: "bot",
      text: replyForPrompt(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleSaveLead = async (e: FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadWa.trim()) return;

    setSavingLead(true);
    setLeadStatus(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName,
          whatsapp: leadWa,
          service_interest: leadNeed,
          message: `Captured via ${mode} demo chat`,
        }),
      });
      const data = (await res.json()) as { success?: boolean };

      if (res.ok && data.success) {
        setLeadStatus({ type: "ok", text: copy.leadSavedOk });
        setLeadName("");
        setLeadWa("");
      } else {
        setLeadStatus({ type: "err", text: copy.leadSavedErr });
      }
    } catch {
      setLeadStatus({ type: "err", text: copy.leadSavedErr });
    } finally {
      setSavingLead(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate("demo", null)}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-900"
        >
          {copy.backHub}
        </button>

        <span className="rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800">
          {copy.badge}
        </span>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-9">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">{copy.title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {copy.subtitle}
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-2">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {copy.quickPrompts.map((qp) => (
                <button
                  key={qp}
                  type="button"
                  onClick={() => sendMessage(qp)}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-teal-600 hover:bg-teal-50/60 hover:text-teal-800"
                >
                  {qp}
                </button>
              ))}
            </div>

            <div className="max-h-80 space-y-3 overflow-y-auto rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.sender === "user"
                        ? "bg-gradient-to-r from-blue-700 to-teal-600 text-white"
                        : "border border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleChatSubmit} className="mt-4 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={copy.inputPlaceholder}
              className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-teal-600 focus:bg-white"
            />
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              {copy.sendBtn}
            </button>
          </form>
        </section>

        <aside className="space-y-4">
          {isLeads && (
            <form
              onSubmit={handleSaveLead}
              className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <h2 className="text-lg font-bold text-slate-900">{copy.leadBoxTitle}</h2>
              <p className="text-xs leading-relaxed text-slate-600">{copy.leadBoxDesc}</p>

              <input
                type="text"
                required
                value={leadName}
                onChange={(e) => setLeadName(e.target.value)}
                placeholder={copy.namePh}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900"
              />
              <input
                type="text"
                required
                value={leadWa}
                onChange={(e) => setLeadWa(e.target.value)}
                placeholder={copy.waPh}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900"
              />
              <input
                type="text"
                value={leadNeed}
                onChange={(e) => setLeadNeed(e.target.value)}
                placeholder={copy.needPh}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900"
              />

              {leadStatus && (
                <p
                  className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                    leadStatus.type === "ok"
                      ? "bg-emerald-50 text-emerald-800"
                      : "bg-rose-50 text-rose-800"
                  }`}
                >
                  {leadStatus.text}
                </p>
              )}

              <button
                type="submit"
                disabled={savingLead}
                className="w-full rounded-xl bg-gradient-to-r from-blue-700 via-teal-600 to-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-60"
              >
                {savingLead ? copy.savingLead : copy.saveLeadBtn}
              </button>
            </form>
          )}

          <div className="space-y-2.5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
            <a
              href={`https://wa.me/${CONTACT_WA_INTL}`}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              {copy.waHandover}
            </a>
            <button
              type="button"
              onClick={() => onNavigate("contact", null)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-900"
            >
              {copy.goContact}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
          }
