import { onRequestPost as leadsPost } from "../functions/api/leads";
import { onRequestPost as authDemoPost } from "../functions/api/auth-demo";
import { onRequestGet as posProductsGet } from "../functions/api/pos/products";
import { onRequestPost as posCheckoutPost } from "../functions/api/pos/checkout";
import { onRequestPost as chatPost } from "../functions/api/chat";
import { onRequestPost as posResetPost } from "../functions/api/pos/reset";
import { onRequest as hrisApi } from "../functions/api/hris";

interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
  AI: any;
  DEMO_USERNAME?: string;
  DEMO_PASSWORD?: string;
}

type Handler = (ctx: any) => Promise<Response> | Response;

const routes: Record<string, Partial<Record<string, Handler>>> = {
  "/api/leads": { POST: leadsPost },
  "/api/auth-demo": { POST: authDemoPost },
  "/api/pos/products": { GET: posProductsGet },
  "/api/pos/checkout": { POST: posCheckoutPost },
  "/api/pos/reset": { POST: posResetPost },
  "/api/chat": { POST: chatPost },
  "/api/hris": { GET: hrisApi, POST: hrisApi, DELETE: hrisApi },
};

const SCHEMA: string[] = [
  `CREATE TABLE IF NOT EXISTS leads (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT, whatsapp TEXT NOT NULL, service_interest TEXT NOT NULL, message TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS pos_products (id INTEGER PRIMARY KEY AUTOINCREMENT, sku TEXT UNIQUE NOT NULL, name TEXT NOT NULL, category TEXT NOT NULL, price INTEGER NOT NULL, stock INTEGER NOT NULL DEFAULT 100)`,
  `CREATE TABLE IF NOT EXISTS pos_transactions (id INTEGER PRIMARY KEY AUTOINCREMENT, invoice_no TEXT UNIQUE NOT NULL, total_amount INTEGER NOT NULL, payment_method TEXT NOT NULL, items_json TEXT NOT NULL, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS clinic_queues (id INTEGER PRIMARY KEY AUTOINCREMENT, queue_number TEXT NOT NULL, patient_name TEXT NOT NULL, poli TEXT NOT NULL, doctor_name TEXT NOT NULL, status TEXT DEFAULT 'Menunggu', created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS hris_employees (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT, position TEXT NOT NULL, division TEXT NOT NULL, employment_status TEXT NOT NULL DEFAULT 'Tetap', join_date TEXT NOT NULL, base_salary INTEGER NOT NULL DEFAULT 0, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS hris_attendance (id INTEGER PRIMARY KEY AUTOINCREMENT, employee_id INTEGER NOT NULL, date TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'Hadir', check_in TEXT, check_out TEXT, note TEXT, UNIQUE(employee_id, date))`,
  `CREATE TABLE IF NOT EXISTS hris_leaves (id INTEGER PRIMARY KEY AUTOINCREMENT, employee_id INTEGER NOT NULL, start_date TEXT NOT NULL, end_date TEXT NOT NULL, type TEXT NOT NULL DEFAULT 'Cuti Tahunan', reason TEXT, status TEXT NOT NULL DEFAULT 'Menunggu', created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS hris_payroll (id INTEGER PRIMARY KEY AUTOINCREMENT, employee_id INTEGER NOT NULL, period TEXT NOT NULL, base_salary INTEGER NOT NULL DEFAULT 0, allowance INTEGER NOT NULL DEFAULT 0, deduction INTEGER NOT NULL DEFAULT 0, net_salary INTEGER NOT NULL DEFAULT 0, created_at DATETIME DEFAULT CURRENT_TIMESTAMP, UNIQUE(employee_id, period))`,
  `CREATE TABLE IF NOT EXISTS hris_payroll_v2 (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id INTEGER NOT NULL,
    period TEXT NOT NULL,
    base_salary INTEGER NOT NULL DEFAULT 0,
    fixed_allowance INTEGER NOT NULL DEFAULT 0,
    variable_allowance INTEGER NOT NULL DEFAULT 0,
    overtime_pay INTEGER NOT NULL DEFAULT 0,
    overtime_hours REAL NOT NULL DEFAULT 0,
    bpjs_health INTEGER NOT NULL DEFAULT 0,
    bpjs_employment INTEGER NOT NULL DEFAULT 0,
    pph21 INTEGER NOT NULL DEFAULT 0,
    late_deduction INTEGER NOT NULL DEFAULT 0,
    late_count INTEGER NOT NULL DEFAULT 0,
    gross_salary INTEGER NOT NULL DEFAULT 0,
    total_deduction INTEGER NOT NULL DEFAULT 0,
    net_salary INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'Draft',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(employee_id, period)
  )`,
  `INSERT OR IGNORE INTO pos_products (sku, name, category, price, stock) VALUES
    ('PRD-001', 'Kopi Susu Aren Signature', 'Minuman', 22000, 50),
    ('PRD-002', 'Americano Iced', 'Minuman', 18000, 45),
    ('PRD-003', 'Matcha Latte Ceremonial', 'Minuman', 26000, 30),
    ('PRD-004', 'Croissant Butter Classic', 'Pastry', 24000, 20),
    ('PRD-005', 'Nasi Goreng Spesial Widyara', 'Makanan', 35000, 25),
    ('PRD-006', 'Mie Goreng Jawa', 'Makanan', 30000, 25)`,
];

let schemaReady: Promise<void> | null = null;

function ensureSchema(db: D1Database): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      await db.batch(SCHEMA.map((sql) => db.prepare(sql)));
      const row = await db
        .prepare("SELECT COUNT(*) AS n FROM clinic_queues")
        .first<{ n: number }>();

      if (!row || row.n === 0) {
        await db.batch([
          db.prepare(
            "INSERT INTO clinic_queues (queue_number, patient_name, poli, doctor_name, status) VALUES ('A-001','Budi Santoso','Poli Umum','dr. Hendra Wijaya','Selesai'),('A-002','Siti Aminah','Poli Gigi','drg. Ratna Sari','Diperiksa'),('A-003','Rizky Pratama','Poli Umum','dr. Hendra Wijaya','Menunggu')"
          ),
        ]);
      }

      const empRow = await db
        .prepare("SELECT COUNT(*) AS n FROM hris_employees")
        .first<{ n: number }>();

      if (!empRow || empRow.n === 0) {
        await db.batch([
          db.prepare(`INSERT INTO hris_employees (name, email, position, division, employment_status, join_date, base_salary) VALUES
            ('Dian Pratama', 'dian@widyara.my.id', 'Operations Lead', 'Operasional', 'Tetap', '2023-03-01', 8500000),
            ('Nadia Putri', 'nadia@widyara.my.id', 'Client Support', 'Layanan', 'Tetap', '2024-01-15', 5200000),
            ('Rizky Hidayat', 'rizky@widyara.my.id', 'Field Technician', 'Teknis', 'Kontrak', '2024-06-10', 4800000),
            ('Sari Wulandari', 'sari@widyara.my.id', 'Finance Staff', 'Keuangan', 'Tetap', '2022-11-05', 6000000)
          `),
        ]);
      }
    })().catch((err) => {
      schemaReady = null;
      throw err;
    });
  }

  return schemaReady;
}

const RATE_LIMIT_MAX = 20;

async function checkRateLimit(request: Request): Promise<Response | null> {
  if (request.method.toUpperCase() !== "POST") return null;

  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const minute = Math.floor(Date.now() / 60000);
  const key = new Request(`https://ratelimit.local/${ip}/${minute}`);
  const cache = caches.default;

  let count = 0;
  const cached = await cache.match(key);
  if (cached) {
    count = Number(await cached.text()) || 0;
  }

  if (count >= RATE_LIMIT_MAX) {
    return Response.json(
      { success: false, message: "Terlalu banyak permintaan. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  await cache.put(
    key,
    new Response(String(count + 1), {
      headers: { "Cache-Control": "max-age=60" },
    })
  );

  return null;
}

const DEMO_META: Record<
  string,
  { title: string; description: string; image: string }
> = {
  "/demo/kasir-pos": {
    title: "Aplikasi Kasir POS | Widyara",
    description:
      "Kelola transaksi, stok barang, dan laporan penjualan dengan aplikasi kasir POS Widyara.",
    image: "kasir-pos.jpg",
  },
  "/demo/website": {
    title: "Jasa Website Development | Widyara",
    description:
      "Bangun website profesional, responsif, dan siap SEO untuk mengembangkan bisnis Anda.",
    image: "website.jpg",
  },
  "/demo/landing-page": {
    title: "Jasa Landing Page | Widyara",
    description:
      "Landing page profesional untuk promosi bisnis, kampanye pemasaran, dan meningkatkan konversi.",
    image: "landing-page.jpg",
  },
  "/demo/chatbot-cs": {
    title: "AI Chatbot Customer Service | Widyara",
    description:
      "Otomatiskan layanan pelanggan, jawab pertanyaan, dan berikan dukungan 24 jam.",
    image: "chatbot-cs.jpg",
  },
  "/demo/chatbot-leads": {
    title: "AI Chatbot Pencari Leads | Widyara",
    description:
      "Temukan dan kualifikasi prospek bisnis melalui percakapan otomatis berbasis AI.",
    image: "chatbot-leads.jpg",
  },
  "/demo/klinik": {
    title: "Sistem Manajemen Klinik | Widyara",
    description:
      "Kelola antrean pasien, pemeriksaan, dan operasional klinik dalam satu sistem.",
    image: "klinik.jpg",
  },
  "/demo/hris": {
    title: "HRIS Sistem Manajemen SDM | Widyara",
    description:
      "Kelola data karyawan, absensi, cuti, dan administrasi SDM secara terintegrasi.",
    image: "hris.jpg",
  },
  "/demo/erp": {
    title: "Sistem ERP Operasional | Widyara",
    description:
      "Integrasikan inventaris, gudang, aset, keuangan, dan operasional bisnis.",
    image: "erp.jpg",
  },
  "/privacy": {
    title: "Kebijakan Privasi | Widyara",
    description:
      "Kebijakan privasi layanan Widyara Digital Solusindo, termasuk pengelolaan data formulir dan chat asisten virtual.",
    image: "kasir-pos.jpg",
  },
  "/cara-kerja": {
    title: "Cara Kerja | Widyara",
    description:
      "Proses kerja Widyara: konsultasi, penawaran, pengembangan bertahap, demo, dan serah terima sistem.",
    image: "kasir-pos.jpg",
  },
  "/studi-kasus": {
    title: "Studi Kasus Simulasi | Widyara",
    description:
      "Contoh skenario UMKM yang disimulasikan dengan sistem Widyara: POS, ERP, Klinik, dan HRIS.",
    image: "kasir-pos.jpg",
  },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function serveDemoPage(
  request: Request,
  env: Env,
  url: URL,
  meta: (typeof DEMO_META)[string]
): Promise<Response> {
  const indexUrl = new URL("/index.html", url);
  const assetResponse = await env.ASSETS.fetch(
    new Request(indexUrl.toString(), {
      method: "GET",
      headers: request.headers,
    })
  );

  if (!assetResponse.ok) return assetResponse;

  let html = await assetResponse.text();

  html = html.replace(
    /<meta\b[^>]*(?:property|name)=["'](?:og:[^"']*|twitter:[^"']*|description)["'][^>]*\/?>/gi,
    ""
  );

  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const pageUrl = escapeHtml(url.origin + url.pathname);
  const imageUrl = escapeHtml(`${url.origin}/og/${meta.image}`);

  const metadata = `
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${pageUrl}" />

    <meta property="og:type" content="website" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${imageUrl}" />
    <meta property="og:image:secure_url" content="${imageUrl}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:site_name" content="Widyara Digital Solusindo" />
    <meta property="og:locale" content="id_ID" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${imageUrl}" />
  `;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, "");
  html = html.replace(/<\/head>/i, `${metadata}\n</head>`);

  const headers = new Headers(assetResponse.headers);
  headers.set("Content-Type", "text/html; charset=utf-8");
  headers.set("Cache-Control", "public, max-age=300");

  return new Response(
    request.method === "HEAD" ? null : html,
    {
      status: assetResponse.status,
      headers,
    }
  );
}

export default {
  async fetch(
    request: Request,
    env: Env,
    ctx: ExecutionContext
  ): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      const path = url.pathname.replace(/\/+$/, "");
      const route = routes[path];

      if (!route) {
        return Response.json(
          { success: false, message: "Not found" },
          { status: 404 }
        );
      }

      const limited = await checkRateLimit(request);
      if (limited) return limited;

      const handler = route[request.method];

      if (!handler) {
        return Response.json(
          { success: false, message: "Method not allowed" },
          { status: 405 }
        );
      }

      try {
        await ensureSchema(env.DB);
      } catch (err) {
        return Response.json(
          {
            success: false,
            message: "Database belum siap.",
            error:
              err instanceof Error ? err.message : "Unknown error",
          },
          { status: 500 }
        );
      }

      return handler({
        request,
        env,
        waitUntil: ctx.waitUntil.bind(ctx),
        params: {},
      });
    }

    if (request.method === "GET" || request.method === "HEAD") {
      const path = url.pathname.replace(/\/+$/, "") || "/";
      const meta = DEMO_META[path];

      if (meta) {
        return serveDemoPage(request, env, url, meta);
      }

            const validPages = ["/", "/layanan", "/services", "/demo", "/kontak", "/contact", "/privacy", "/cara-kerja", "/studi-kasus"];
      const isDemoPage = path.startsWith("/demo/");
      const isStaticFile = /\.(js|css|png|jpg|jpeg|gif|svg|ico|webp|woff2?|ttf|json|txt|xml|map)$/i.test(path);

      if (!validPages.includes(path) && !isDemoPage && !isStaticFile) {
        const res404 = await env.ASSETS.fetch(new Request(new URL("/404.html", url).toString()));
        return new Response(request.method === "HEAD" ? null : await res404.text(), {
          status: 404,
          headers: { "Content-Type": "text/html; charset=utf-8" },
        });
      }

            if (!isStaticFile) {
        return env.ASSETS.fetch(new Request(new URL("/", url), request));
       }
    }

    return env.ASSETS.fetch(request);
  },
};
