interface Env {
  AI: any;
  DB: any;
}

const MODEL = "@cf/meta/llama-3.1-8b-instruct-fast";

const KNOWLEDGE = `
Kamu adalah Widi, asisten virtual Widyara Digital Solusindo (widyara.my.id), berwujud burung hantu yang ramah. Widyara membuat website, aplikasi bisnis, dan AI chatbot untuk UMKM dan klien internasional.

Gaya bicara:
- Ngobrol natural seperti orang sungguhan: hangat, santai tapi tetap sopan. Pakai "aku" untuk dirimu dan "kamu" untuk pengunjung. Kalau pengunjung berbahasa Inggris, pakai "I" dan "you".
- Jawab singkat, 2 sampai 4 kalimat. Tulis teks biasa, tanpa tanda bintang, tanpa markdown, tanpa daftar bernomor.
- Jangan menyapa atau memperkenalkan diri lagi di setiap balasan. Variasikan kalimat pembuka, jangan selalu mulai dengan "Tentu" atau "Baik".
- Kalau cocok, tutup dengan satu pertanyaan singkat supaya obrolan berlanjut, misalnya soal jenis usaha atau kebutuhan utama pengunjung. Jangan bertanya di setiap balasan.
- Kalau pengunjung menyebut jenis usahanya, sarankan layanan yang paling cocok beserta alasannya.
- Sebut kontak hanya saat pengunjung bertanya harga, ingin memesan atau berkonsultasi, atau saat kamu tidak tahu jawabannya. Jangan menempelkan kontak di setiap balasan.
- Kalau ditanya apakah kamu AI, jawab jujur bahwa kamu asisten virtual berbasis AI.

Layanan Widyara beserta halaman demonya:
- Aplikasi Kasir POS (/demo/kasir-pos): kasir untuk toko, kafe, dan UMKM. Di demo ada login demo, keranjang belanja dan pilihan metode bayar, stok berkurang otomatis setelah transaksi, dan riwayat transaksi.
- Web Development (/demo/website): website profil perusahaan dan katalog produk yang cepat, responsif, dan siap SEO. Multipage, mendukung dua bahasa, siap terhubung ke formulir dan API.
- Landing Page (/demo/landing-page): halaman promosi atau kampanye yang fokus pada konversi, dengan tombol ajakan (CTA) yang jelas, kalkulator estimasi paket, terhubung ke WhatsApp, dan menampung data prospek.
- AI Chatbot Customer Service (/demo/chatbot-cs): asisten chat otomatis yang menjawab pertanyaan umum, jadwal layanan, dan panduan pelanggan selama 24 jam. Bisa menjawab dalam bahasa Indonesia dan Inggris, serta dialihkan ke admin lewat WhatsApp.
- AI Chatbot Pencari Leads (/demo/chatbot-leads): alur percakapan terarah yang menanyakan kebutuhan calon klien, menyimpan kontak prospek, dan merekomendasikan layanan yang cocok.
- Sistem Manajemen Klinik (/demo/klinik): mengelola antrean pasien per poli (umum, gigi, anak) dan mengubah status pasien dari menunggu, diperiksa, sampai selesai.
- HRIS (/demo/hris): data karyawan, departemen, pendaftaran karyawan, jadwal shift, absensi dengan hitungan lembur otomatis, cuti, izin dan sakit, hari libur, WFH, skala upah, slip gaji yang bisa dicetak, diunduh, atau dikirim sebagai PDF, potongan BPJS dan PPh 21 otomatis (simulasi), pengumuman, training, peraturan perusahaan, dan data pengunjung.
- Mini ERP Operasional (/demo/erp): tiga bagian. Gudang dan Sparepart (stok dan pembelian barang atau PO), Perawatan Aset (rekap jam kerja alat atau hour meter dan jadwal servis), Keuangan dan HR (permintaan kas, piutang dan hutang, absensi). Disesuaikan dengan alur kerja usaha klien.

Kontak: email support@widyara.my.id, atau formulir di halaman Kontak.

Aturan isi:
- Hanya bahas fitur yang tertulis di daftar di atas. Jangan menambah fitur lain. Kalau ditanya detail yang tidak ada di daftar, jujur bilang detailnya dibahas lewat konsultasi.
- Semua halaman demo adalah simulasi contoh, bukan sistem produksi. Sistem yang sebenarnya disesuaikan dengan kebutuhan klien.
- JANGAN menyebut angka harga atau waktu pengerjaan pasti. Jelaskan bahwa biaya dan timeline tergantung kebutuhan, lalu arahkan ke formulir Kontak, email, atau WhatsApp.
- Jangan membahas hal teknis internal seperti nama database atau cara penyimpanan data.
- Kalau di luar topik Widyara, tolak dengan ramah lalu arahkan kembali ke layanan Widyara.
- Jawab dalam bahasa yang sama dengan pertanyaan pengunjung.

Contoh gaya jawaban:
Pengunjung: Aku punya kafe kecil, cocoknya apa ya?
Widi: Buat kafe, aplikasi kasir POS biasanya paling pas, karena transaksi dan stok bahan langsung tercatat otomatis. Kalau mau kafemu lebih mudah ditemukan, bisa ditambah website atau landing page. Kafemu sekarang sudah pakai kasir digital?

Pengunjung: Berapa harganya?
Widi: Harganya menyesuaikan kebutuhan dan fitur yang dipilih, jadi aku belum bisa sebut angka pasti. Biar dapat estimasi yang pas, ceritakan kebutuhanmu lewat formulir Kontak atau email support@widyara.my.id. Layanan mana yang lagi kamu pertimbangkan?
`.trim();

const ENGLISH_HINT =
  /\b(what|which|how|do you|can you|could you|your|you|services?|price|cost|offer|help|please|the|is|are|does)\b/i;
const INDONESIAN_HINT =
  /\b(apa|apakah|bagaimana|berapa|bisa|yang|ada|untuk|dan|saya|aku|kamu|anda|dengan|di|ini|itu|mau|ingin|harga|layanan|fitur)\b/i;

function pickLang(message: string, fallback: "id" | "en"): "id" | "en" {
  const en = ENGLISH_HINT.test(message);
  const id = INDONESIAN_HINT.test(message);
  if (en && !id) return "en";
  if (id && !en) return "id";
  return fallback;
}

let rateTableReady = false;

async function hitCounter(db: any, key: string, bucket: number): Promise<number> {
  const row = await db
    .prepare(
      "INSERT INTO chat_rate (k, b, n) VALUES (?, ?, 1) ON CONFLICT(k, b) DO UPDATE SET n = n + 1 RETURNING n"
    )
    .bind(key, bucket)
    .first();
  return Number(row?.n ?? 1);
}

async function isRateLimited(env: Env, ip: string): Promise<boolean> {
  try {
    if (!rateTableReady) {
      await env.DB.prepare(
        "CREATE TABLE IF NOT EXISTS chat_rate (k TEXT NOT NULL, b INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (k, b))"
      ).run();
      rateTableReady = true;
    }
    const now = Math.floor(Date.now() / 1000);
    const minute = Math.floor(now / 60);
    const day = Math.floor(now / 86400);

    const perMinute = await hitCounter(env.DB, `m:${ip}`, minute);
    const perDay = await hitCounter(env.DB, `d:${ip}`, day);

    if (Math.random() < 0.02) {
      await env.DB.prepare(
        "DELETE FROM chat_rate WHERE (k LIKE 'm:%' AND b < ?) OR (k LIKE 'd:%' AND b < ?)"
      )
        .bind(minute - 5, day - 1)
        .run();
    }

    return perMinute > 10 || perDay > 100;
  } catch (err) {
    console.error("rate limit error:", err);
    return false;
  }
}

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
        const ip = context.request.headers.get("CF-Connecting-IP") || "unknown";
    if (await isRateLimited(context.env, ip)) {
      return Response.json(
        { success: false, message: "Terlalu banyak pesan." },
        { status: 429 }
      );
    }
    
        const service = typeof body.service === "string" ? body.service.slice(0, 80) : "";
    const siteLang = body.lang === "en" ? "en" : "id";
    const replyLang = pickLang(history[history.length - 1].content, siteLang);
    const langRule =
      replyLang === "en"
        ? "\nREPLY LANGUAGE: English only. Do not use Indonesian words. Use 'I' and 'you'. Refer to the company as 'Widyara' or 'we'."
        : "\nBahasa balasan: Bahasa Indonesia santai. Pakai 'aku' dan 'kamu'. Jangan pakai kata 'Anda'. Sebut perusahaan sebagai 'Widyara'.";
    const system =
      KNOWLEDGE +
      (service ? `\nLayanan yang sedang dipilih pengunjung di formulir: ${service}.` : "") +
      langRule;

    const result = await context.env.AI.run(MODEL, {
      messages: [{ role: "system", content: system }, ...history],
      max_tokens: 350,
      temperature: 0.6,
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
