interface Env {
  DB: D1Database;
}

interface CheckoutItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const body = (await context.request.json()) as {
      items?: CheckoutItem[];
      payment_method?: string;
    };

    const items = body.items ?? [];
    const paymentMethod = body.payment_method?.trim() || "Tunai";

    if (!Array.isArray(items) || items.length === 0) {
      return new Response(
        JSON.stringify({ success: false, message: "Keranjang transaksi masih kosong." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const totalAmount = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const invoiceNo = `INV-${Date.now()}`;

    const statements: D1PreparedStatement[] = [
      context.env.DB.prepare(
        `INSERT INTO pos_transactions (invoice_no, total_amount, payment_method, items_json)
         VALUES (?, ?, ?, ?)`
      ).bind(invoiceNo, totalAmount, paymentMethod, JSON.stringify(items)),
    ];

    for (const item of items) {
      statements.push(
        context.env.DB.prepare(
          `UPDATE pos_products
           SET stock = CASE WHEN stock - ? >= 0 THEN stock - ? ELSE 0 END
           WHERE id = ?`
        ).bind(item.qty, item.qty, item.id)
      );
    }

    await context.env.DB.batch(statements);

    return new Response(
      JSON.stringify({
        success: true,
        invoice_no: invoiceNo,
        total_amount: totalAmount,
        payment_method: paymentMethod,
      }),
      { status: 201, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        success: false,
        message: "Gagal memproses transaksi POS.",
        error: err instanceof Error ? err.message : "Unknown error",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};
