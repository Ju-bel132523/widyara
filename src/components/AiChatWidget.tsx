import { useEffect, useRef, useState } from "react";
import { Lang } from "../data/i18n";

interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}

interface AiChatWidgetProps {
  lang: Lang;
  hidden?: boolean;
  onOpenContact: () => void;
}

const COPY = {
  id: {
    subtitle: "Asisten virtual Widyara",
    welcome:
      "Halo, aku Widi! Tanya apa saja soal layanan Widyara: kasir POS, website, chatbot, klinik, HRIS, atau Mini ERP.",
    placeholder: "Tulis pertanyaan...",
    send: "Kirim",
    contact: "Isi Form Kontak",
    open: "Tanya Widi, asisten virtual",
    close: "Tutup chat",
    fallback:
      "Maaf, Widi sedang tidak bisa menjawab. Silakan hubungi kami lewat email support@widyara.my.id.",
        slow: "Pelan-pelan ya, pesannya terlalu cepat. Coba lagi sebentar lagi.",
    suggestions: [
      "Layanan apa saja yang ada?",
      "Fitur apa saja di HRIS?",
      "Bagaimana cara menghubungi Widyara?",
    ],
  },
  en: {
    subtitle: "Widyara virtual assistant",
    welcome:
      "Hi, I'm Widi! Ask me anything about Widyara's services: POS, websites, chatbots, clinic systems, HRIS, or Mini ERP.",
    placeholder: "Type your question...",
    send: "Send",
    contact: "Open Contact Form",
    open: "Ask Widi, the virtual assistant",
    close: "Close chat",
    fallback:
      "Sorry, Widi can't answer right now. Please reach us at support@widyara.my.id or WhatsApp 085283212487.",
        slow: "Easy there, that was a lot of messages. Please try again in a moment.",
    suggestions: [
      "What services do you offer?",
      "What features does the HRIS have?",
      "How can I contact Widyara?",
    ],
  },
};

function WidiFace({ className }: { className?: string }) {
  return (
    <svg viewBox="24 34 172 168" className={className} aria-hidden="true">
      <polygon points="54,84 54,40 92,72" fill="#0037b0" />
      <polygon points="166,84 166,40 128,72" fill="#0037b0" />
      <rect x="40" y="70" width="140" height="130" rx="44" fill="#0037b0" />
      <path
        d="M96 90 L103 102 L110 92 L117 102 L124 90"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="82" cy="136" r="25" fill="#ffffff" />
      <circle cx="138" cy="136" r="25" fill="#ffffff" />
      <circle cx="86" cy="139" r="11" fill="#0a1a4a" />
      <circle cx="134" cy="139" r="11" fill="#0a1a4a" />
      <circle cx="90" cy="134" r="3.5" fill="#ffffff" />
      <circle cx="138" cy="134" r="3.5" fill="#ffffff" />
      <polygon points="100,156 120,156 110,174" fill="#ffb800" />
      <rect x="28" y="120" width="14" height="40" rx="7" fill="#ffb800" />
      <rect x="178" y="120" width="14" height="40" rx="7" fill="#ffb800" />
      <path
        d="M185 158 Q185 190 140 190"
        fill="none"
        stroke="#ffb800"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="138" cy="190" r="6" fill="#ffb800" />
    </svg>
  );
}

function WidiBadge({ className }: { className?: string }) {
  return (
    <svg viewBox="242 76 116 116" className={className} aria-hidden="true">
      <polygon points="265,112 267,80 291,97" fill="#0037b0" />
      <polygon points="335,112 333,80 309,97" fill="#0037b0" />
      <circle cx="300" cy="140" r="48" fill="#0037b0" />
      <circle cx="284" cy="136" r="11" fill="#ffffff" />
      <circle cx="316" cy="136" r="11" fill="#ffffff" />
      <circle cx="286" cy="138" r="5" fill="#0a1a4a" />
      <circle cx="314" cy="138" r="5" fill="#0a1a4a" />
      <polygon points="295,149 305,149 300,158" fill="#ffb800" />
      <rect x="245" y="128" width="9" height="26" rx="4.5" fill="#ffb800" />
      <rect x="346" y="128" width="9" height="26" rx="4.5" fill="#ffb800" />
      <path
        d="M350 152 Q350 174 320 174"
        fill="none"
        stroke="#ffb800"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="318" cy="174" r="4.5" fill="#ffb800" />
    </svg>
  );
}

function TypedText({
  text,
  animate,
  onTick,
}: {
  text: string;
  animate: boolean;
  onTick: () => void;
}) {
  const [count, setCount] = useState(animate ? 0 : text.length);
  const posRef = useRef(animate ? 0 : text.length);

  useEffect(() => {
    if (!animate) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      posRef.current = text.length;
      setCount(text.length);
      return;
    }
    const id = window.setInterval(() => {
      posRef.current = Math.min(posRef.current + 3, text.length);
      setCount(posRef.current);
      if (posRef.current >= text.length) window.clearInterval(id);
    }, 20);
    return () => window.clearInterval(id);
  }, [text, animate]);

  useEffect(() => {
    onTick();
  }, [count]);

  return (
    <span
      onClick={() => {
        posRef.current = text.length;
        setCount(text.length);
      }}
    >
      {text.slice(0, count)}
    </span>
  );
}

export function AiChatWidget({ lang, hidden, onOpenContact }: AiChatWidgetProps) {
  const t = COPY[lang];
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [typingIdx, setTypingIdx] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const openIt = () => setOpen(true);
    window.addEventListener("widyara:open-ai", openIt);
    return () => window.removeEventListener("widyara:open-ai", openIt);
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

    useEffect(() => {
    if (!open) setTypingIdx(null);
  }, [open]);

    function scrollDown() {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
    }

  async function send(text: string) {
    const prompt = text.trim().slice(0, 500);
    if (!prompt || busy) return;

    const history: ChatTurn[] = [...messages, { role: "user", text: prompt }];
    setMessages([...history, { role: "assistant", text: "..." }]);
    setInput("");
    setBusy(true);

    let reply = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, lang }),
      });
            if (res.status === 429) {
        reply = t.slow;
      } else {
        const data = (await res.json()) as { success?: boolean; reply?: string };
        if (res.ok && data.success && data.reply) reply = data.reply;
      }
    } catch {
      // jatuh ke pesan cadangan di bawah
    }

    if (!reply) reply = t.fallback;
    setTypingIdx(history.length);
    setMessages([...history, { role: "assistant", text: reply }]);
    setBusy(false);
  }
    

  if (hidden) return null;

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t.open}
          className="fixed bottom-20 right-4 z-50 transition hover:scale-105 sm:bottom-6 sm:right-6"
        >
          <WidiBadge className="h-16 w-16 drop-shadow-lg" />
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-label="Widi"
          className="fixed inset-x-3 bottom-3 z-50 flex h-[min(78dvh,600px)] flex-col overflow-hidden rounded-lg border border-border bg-card shadow-2xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[380px]"
        >
          <header className="flex items-center gap-3 bg-accent px-4 py-3 text-white">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
              <WidiFace className="h-9 w-9" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-base font-bold leading-tight">Widi</div>
              <div className="truncate text-xs text-white/80">{t.subtitle}</div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className="flex h-9 w-9 items-center justify-center rounded-sm text-xl leading-none transition hover:bg-white/15"
            >
              ×
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-2.5 overflow-y-auto bg-muted/40 p-3.5">
            <div className="mr-6 rounded-sm border border-border bg-card px-3.5 py-2.5 text-sm leading-relaxed text-foreground">
              {t.welcome}
            </div>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {t.suggestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="rounded-sm border border-accent/40 bg-mist-blue px-3 py-1.5 text-left text-xs font-medium text-accent transition hover:bg-accent hover:text-white"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {messages.map((item, idx) => (
              <div
                key={idx}
                className={`whitespace-pre-wrap rounded-sm px-3.5 py-2.5 text-sm leading-relaxed ${
                  item.role === "user"
                    ? "ml-8 bg-accent text-white"
                    : "mr-6 border border-border bg-card text-foreground"
                                } ${item.text === "..." ? "animate-pulse" : ""}`}
              >
                {item.role === "assistant" && item.text !== "..." ? (
                  <TypedText
                    key={`${idx}-${item.text.length}`}
                    text={item.text}
                    animate={idx === typingIdx}
                    onTick={scrollDown}
                  />
                ) : (
                  item.text
                )}
              </div>
            ))}
          </div>

          <div className="space-y-2 border-t border-border bg-card p-3">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenContact();
              }}
              className="w-full rounded-sm border border-border px-3 py-1.5 text-xs font-medium text-accent transition hover:border-accent"
            >
              {t.contact}
            </button>
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    send(input);
                  }
                }}
                placeholder={t.placeholder}
                className="min-w-0 flex-1 rounded-sm border border-border bg-card px-3.5 py-2 text-base text-foreground outline-none focus:border-accent sm:text-sm"
              />
              <button
                type="button"
                onClick={() => send(input)}
                disabled={busy}
                className="rounded-sm bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accent/85 disabled:opacity-60"
              >
                {t.send}
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
