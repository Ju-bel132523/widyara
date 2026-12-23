interface Env {
  DB: D1Database;
}

interface CheckoutItem {
  id: number;
  qty: number;
}

interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
}

const jsonResponse = (
  data: Record<string, unknown>,
  status: number
): Response => {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
};

function getJakartaDatePrefix(): string {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const year = parts.find((p) => p.type === "year")?.value ?? "0000";
  const month = parts.find((p) => p.type === "month")?.value ?? "00";
  const day = parts.find((p) => p.type === "day")?.value ?? "00";

  return `${year}${month}${day}`;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const { request, env } = context;

    if (!request.headers.get("Content-Type")?.includes("application/json")) {
      return jsonResponse(
        { success: false, message: "Request harus menggunakan JSON." },
        415
      );
    }

    const body = (await request.json()) as {
      items?: CheckoutItem[];
      payment_method?: string;
    };

    const items = body.items;

    const allowedPaymentMethods = ["QRIS", "Tunai", "Transfer"];

    const paymentMethod =
      typeof body.payment_method === "string"
        ? body.payment_method.trim()
        : "Tunai";

    if (!allowedPaymentMethods.includes(paymentMethod)) {
      return jsonResponse(
        { success: false, message: "Metode pembayaran tidak valid." },
        400
      );
    }

    if (!Array.isArray(items) || items.length === 0 || items.length > 100) {
      return jsonResponse(
        { success: false, message: "Keranjang transaksi tidak valid." },
        400
      );
    }

    const productIds = new Set<number>();

    for (const item of items) {
      if (
        !item ||
        !Number.isSafeInteger(item.id) ||
        item.id <= 0 ||
        !Number.isSafeInteger(item.qty) ||
        item.qty <= 0 ||
        item.qty > 10000
      ) {
        return jsonResponse(
          { success: false, message: "ID produk atau quantity tidak valid." },
          400
        );
      }

      if (productIds.has(item.id)) {
        return jsonResponse(
          { success: false, message: "Produk duplikat dalam keranjang." },
          400
        );
      }

      productIds.add(item.id);
    }

    const verifiedItems: {
      id: number;
      sku: string;
      name: string;
      price: number;
      qty: number;
    }[] = [];

    let totalAmount = 0;

    for (const item of items) {
      const product = await env.DB.prepare(
        `SELECT id, sku, name, price, stock
         FROM pos_products
         WHERE id = ?`
      )
        .bind(item.id)
        .first<Product>();

      if (!product) {
        return jsonResponse(
          { success: false, message: "Produk tidak ditemukan." },
          404
        );
      }

      if (
        !Number.isSafeInteger(product.price) ||
        product.price < 0 ||
        !Number.isSafeInteger(product.stock) ||
        product.stock < item.qty
      ) {
        return jsonResponse(
          {
            success: false,
            message: `Stok tidak mencukupi untuk ${product.name}.`,
          },
          409
        );
      }

      const subtotal = product.price * item.qty;

      if (!Number.isSafeInteger(subtotal)) {
        return jsonResponse(
          { success: false, message: "Nilai transaksi tidak valid." },
          400
        );
      }

      totalAmount += subtotal;

      if (!Number.isSafeInteger(totalAmount)) {
        return jsonResponse(
          { success: false, message: "Total transaksi terlalu besar." },
          400
        );
      }

      verifiedItems.push({
        id: product.id,
        sku: product.sku,
        name: product.name,
        price: product.price,
        qty: item.qty,
      });
    }

    // Format invoice ramah kasir: INV-YYYYMMDD-0001
    const datePrefix = getJakartaDatePrefix();
    const invoicePrefix = `INV-${datePrefix}-`;

    const lastRow = await env.DB.prepare(
      `SELECT invoice_no
       FROM pos_transactions
       WHERE invoice_no LIKE ?
       ORDER BY invoice_no DESC
       LIMIT 1`
    )
      .bind(`${invoicePrefix}%`)
      .first<{ invoice_no: string }>();

    let nextSeq = 1;
    if (lastRow?.invoice_no) {
      const lastSeq = Number(lastRow.invoice_no.slice(invoicePrefix.length));
      if (Number.isFinite(lastSeq) && lastSeq > 0) {
        nextSeq = lastSeq + 1;
      }
    }

    const invoiceNo = `${invoicePrefix}${String(nextSeq).padStart(4, "0")}`;

    const statements: D1PreparedStatement[] = [];

    for (const item of verifiedItems) {
      statements.push(
        env.DB.prepare(
          `UPDATE pos_products
           SET stock = stock - ?
           WHERE id = ? AND stock >= ?`
        ).bind(item.qty, item.id, item.qty)
      );
    }

    statements.push(
      env.DB.prepare(
        `INSERT INTO pos_transactions
         (invoice_no, total_amount, payment_method, items_json)
         VALUES (?, ?, ?, ?)`
      ).bind(
        invoiceNo,
        totalAmount,
        paymentMethod,
        JSON.stringify(verifiedItems)
      )
    );

    await env.DB.batch(statements);

    return jsonResponse(
      {
        success: true,
        invoice_no: invoiceNo,
        total_amount: totalAmount,
        payment_method: paymentMethod,
        items: verifiedItems,
      },
      201
    );
  } catch {
    return jsonResponse(
      {
        success: false,
        message: "Gagal memproses transaksi POS.",
      },
      500
    );
  }
};
