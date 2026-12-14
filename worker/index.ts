import { onRequestPost as leadsPost } from "../functions/api/leads";
import { onRequestPost as authDemoPost } from "../functions/api/auth-demo";
import { onRequestGet as posProductsGet } from "../functions/api/pos/products";
import { onRequestPost as posCheckoutPost } from "../functions/api/pos/checkout";

interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
  DEMO_USERNAME?: string;
  DEMO_PASSWORD?: string;
}

type Handler = (ctx: any) => Promise<Response> | Response;

const routes: Record<string, Partial<Record<string, Handler>>> = {
  "/api/leads": { POST: leadsPost },
  "/api/auth-demo": { POST: authDemoPost },
  "/api/pos/products": { GET: posProductsGet },
  "/api/pos/checkout": { POST: posCheckoutPost },
};

// Membuat tabel otomatis saat API pertama dipanggil (aman diulang).
const SCHEMA: string[] = [
  `CREATE TABLE IF NOT EXISTS leads (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT, whatsapp TEXT NOT NULL, service_interest TEXT NOT NULL, message TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS pos_products (id INTEGER PRIMARY KEY AUTOINCREMENT, sku TEXT UNIQUE NOT NULL, name TEXT NOT NULL, category TEXT NOT NULL, price INTEGER NOT NULL, stock INTEGER NOT NULL DEFAULT 100)`,
  `CREATE TABLE IF NOT EXISTS pos_transactions (id INTEGER PRIMARY KEY AUTOINCREMENT, invoice_no TEXT UNIQUE NOT NULL, total_amount INTEGER NOT NULL, payment_method TEXT NOT NULL, items_json TEXT NOT NULL, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS clinic_queues (id INTEGER PRIMARY KEY AUTOINCREMENT, queue_number TEXT NOT NULL, patient_name TEXT NOT NULL, poli TEXT NOT NULL, doctor_name TEXT NOT NULL, status TEXT DEFAULT 'Menunggu', created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`,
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
      // Isi contoh antrean klinik hanya jika tabelnya masih kosong.
      const row = await db.prepare("SELECT COUNT(*) AS n FROM clinic_queues").first<{ n: number }>();
      if (!row || row.n === 0) {
        await db.batch([
          db.prepare(
            "INSERT INTO clinic_queues (queue_number, patient_name, poli, doctor_name, status) VALUES ('A-001','Budi Santoso','Poli Umum','dr. Hendra Wijaya','Selesai'),('A-002','Siti Aminah','Poli Gigi','drg. Ratna Sari','Diperiksa'),('A-003','Rizky Pratama','Poli Umum','dr. Hendra Wijaya','Menunggu')"
          ),
        ]);
      }
    })().catch((err) => {
      schemaReady = null; // coba lagi di request berikutnya
      throw err;
    });
  }
  return schemaReady;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      const path = url.pathname.replace(/\/+$/, "");
      const route = routes[path];
      if (!route) {
        return Response.json({ success: false, message: "Not found" }, { status: 404 });
      }
      const handler = route[request.method];
      if (!handler) {
        return Response.json({ success: false, message: "Method not allowed" }, { status: 405 });
      }
      try {
        await ensureSchema(env.DB);
      } catch (err) {
        return Response.json(
          {
            success: false,
            message: "Database belum siap.",
            error: err instanceof Error ? err.message : "Unknown error",
          },
          { status: 500 }
        );
      }
      return handler({ request, env, waitUntil: ctx.waitUntil.bind(ctx), params: {} });
    }

    return env.ASSETS.fetch(request);
  },
};
