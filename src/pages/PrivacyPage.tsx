import { PageRoute } from "../components/Navbar";
import { Lang } from "../data/i18n";

interface PrivacyPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: null) => void;
}

export function PrivacyPage({ lang, onNavigate }: PrivacyPageProps) {
  const copy = {
    id: {
      badge: "Kebijakan Privasi",
      title: "Kebijakan Privasi Widyara",
      updated: "Terakhir diperbarui: Desember 2026",
      back: "← Kembali ke Beranda",
      sections: [
        {
          h: "1. Data yang Kami Kumpulkan",
          p: "Kami dapat mengumpulkan nama, alamat email, nomor WhatsApp, layanan yang diminati, dan pesan yang Anda kirim melalui formulir kontak, chat asisten virtual, atau WhatsApp. Kami juga dapat mencatat data teknis dasar seperti alamat IP untuk mencegah penyalahgunaan.",
        },
        {
          h: "2. Penggunaan Data",
          p: "Data digunakan untuk membalas pertanyaan, menyiapkan penawaran, dan berkomunikasi terkait layanan Widyara. Kami tidak menjual atau menyewakan data Anda kepada pihak ketiga.",
        },
        {
          h: "3. Pemrosesan oleh Pihak Ketiga",
          p: "Formulir dan basis data kami berjalan di Cloudflare. Percakapan dengan asisten virtual Widi dapat diproses oleh penyedia model AI (Cloudflare Workers AI) untuk menghasilkan jawaban. Data demo pada halaman simulasi hanya bersifat contoh dan dapat direset kapan saja.",
        },
        {
          h: "4. Penyimpanan dan Retensi",
          p: "Data disimpan selama diperlukan untuk menanggapi permintaan Anda atau memenuhi kewajiban hukum. Anda dapat meminta penghapusan data kapan saja melalui kontak di bawah.",
        },
        {
          h: "5. Hak Anda",
          p: "Anda berhak meminta akses, koreksi, atau penghapusan data pribadi Anda. Kirim permintaan ke alamat email kontak kami.",
        },
        {
          h: "6. Kontak",
          p: "Pertanyaan tentang kebijakan ini dapat dikirim ke support@widyara.my.id.",
        },
      ],
    },
    en: {
      badge: "Privacy Policy",
      title: "Widyara Privacy Policy",
      updated: "Last updated: December 2026",
      back: "← Back to Home",
      sections: [
        {
          h: "1. Data We Collect",
          p: "We may collect your name, email address, WhatsApp number, service interest, and messages you send through contact forms, the virtual assistant chat, or WhatsApp. We may also log basic technical data such as IP address to prevent abuse.",
        },
        {
          h: "2. How We Use Data",
          p: "Data is used to respond to inquiries, prepare proposals, and communicate about Widyara services. We do not sell or rent your data to third parties.",
        },
        {
          h: "3. Third-Party Processing",
          p: "Our forms and database run on Cloudflare. Conversations with the Widi virtual assistant may be processed by an AI model provider (Cloudflare Workers AI) to generate answers. Demo data on simulation pages is for illustration only and may be reset at any time.",
        },
        {
          h: "4. Storage and Retention",
          p: "Data is stored as long as needed to respond to your request or meet legal obligations. You may request deletion at any time via the contact below.",
        },
        {
          h: "5. Your Rights",
          p: "You have the right to request access, correction, or deletion of your personal data. Send requests to our contact email.",
        },
        {
          h: "6. Contact",
          p: "Questions about this policy can be sent to support@widyara.my.id.",
        },
      ],
    },
  }[lang];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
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
        <h1 className="mt-4 text-3xl font-bold text-foreground">{copy.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{copy.updated}</p>

        <div className="mt-8 space-y-6">
          {copy.sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-lg font-bold text-foreground">{s.h}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
