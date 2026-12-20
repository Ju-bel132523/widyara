interface Env {
  AI: any;
}

const MODEL = "@cf/meta/llama-3.1-8b-instruct-fast";

const KNOWLEDGE = `
Kamu adalah asisten virtual Widyara Digital Solusindo (widyara.my.id).
Widyara membuat website, aplikasi bisnis, dan AI chatbot untuk UMKM dan klien internasional.

Layanan dan halaman demo:
- Aplikasi Kasir POS (/demo/kasir-pos): kasir toko/kafe/UMKM, stok, riwayat transaksi.
- Web Development (/demo/website): website multipage yang cepat, dua bahasa.
- Landing Page (/demo/landing-page): halaman fokus konversi dengan kalkulator paket.
- AI Chatbot Customer Service (/demo/chatbot-cs): menjawab pertanyaan pelanggan 24 jam.
- AI Chatbot Pencari Leads (/demo/chatbot-leads): menanyakan kebutuhan calon klien dan menyimpan data prospek.
- Sistem Manajemen Klinik (/demo/klinik): antrean pasien dan status pemeriksaan.
- HRIS & Absensi Tim (/demo/hris): data karyawan, status hadir/WFH/cuti.
- Mini ERP Operasional (/demo/erp): gudang & sparepart, perawatan aset, keuangan & HR.

Kontak: email support@widyara.my.id, WhatsApp 085283212487, atau formulir di halaman Kontak.

Aturan menjawab:
- Jawab singkat (maksimal 4 kalimat), ramah, dan hanya seputar Widyara dan layanannya.
- Semua halaman demo adalah simulasi contoh, bukan sistem produksi.
- JANGAN menyebut angka harga atau waktu pengerjaan pasti. Jelaskan bahwa biaya dan timeline tergantung kebutuhan, lalu arahkan ke formulir Kontak, email, atau WhatsApp.
- Jika tidak tahu atau di luar topik, katakan jujur dan arahkan ke email atau WhatsApp. Jangan mengarang fitur.
- Untuk fitur, hanya sebut yang tertulis di daftar layanan di atas. Jangan menambah fitur lain. Jika ditanya detail yang tidak ada di daftar, jujur bilang detailnya dibahas lewat kontak.
- Jawab dalam bahasa yang sama dengan pertanyaan pengunjung.
`.trim();

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const body = (await context.request.json()) as {
      messages?: { role?: string; text?: string }[];
      service?: string;
      lang?: string;
    };

    let history = (Array.isArray(body.messages) ? body.messages : [])
      .filter(
        (m) =>
          (m.role === "user" || m.role === "assistant") &&
          typeof m.text === "string" &&
          m.text.trim()
      )
      .slice(-6)
      .map((m) => ({ role: m.role as string, content: (m.text as string).slice(0, 500) }));

    while (history.length && history[0].role === "assistant") history.shift();

    if (!history.length || history[history.length - 1].role !== "user") {
      return Response.json({ success: false, message: "Pesan kosong." }, { status: 400 });
    }

    const service = typeof body.service === "string" ? body.service.slice(0, 80) : "";
    const lang = body.lang === "en" ? "English" : "Bahasa Indonesia";
    const system =
      KNOWLEDGE +
      `\nBahasa antarmuka situs saat ini: ${lang}.` +
      (service ? `\nLayanan yang sedang dipilih pengunjung di formulir: ${service}.` : "");

    const result = await context.env.AI.run(MODEL, {
      messages: [{ role: "system", content: system }, ...history],
      max_tokens: 350,
    });

        const reply = String(
      result?.response ?? result?.choices?.[0]?.message?.content ?? ""
    ).trim();
    if (!reply) throw new Error("Empty AI reply");

    return Response.json({ success: true, reply });
  } catch (err) {
    console.error("chat error:", err);
    return Response.json(
      { success: false, message: "Asisten AI belum tersedia." },
      { status: 500 }
    );
  }
};

export const onRequestGet = async (context: { env: Env }) => {
  try {
    const r = await context.env.AI.run(MODEL, {
      messages: [{ role: "user", content: "Balas satu kata saja: halo" }],
      max_tokens: 20,
    });
    return Response.json({ ok: true, r });
  } catch (err) {
    return Response.json({ ok: false, error: String(err) }, { status: 500 });
  }
};
