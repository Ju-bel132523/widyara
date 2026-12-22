export async function onRequestPost({ env }: { env: any }) {
  try {
    await env.DB.batch([
      env.DB.prepare("UPDATE pos_products SET stock = 50 WHERE sku = 'PRD-001'"),
      env.DB.prepare("UPDATE pos_products SET stock = 45 WHERE sku = 'PRD-002'"),
      env.DB.prepare("UPDATE pos_products SET stock = 30 WHERE sku = 'PRD-003'"),
      env.DB.prepare("UPDATE pos_products SET stock = 20 WHERE sku = 'PRD-004'"),
      env.DB.prepare("UPDATE pos_products SET stock = 25 WHERE sku = 'PRD-005'"),
      env.DB.prepare("UPDATE pos_products SET stock = 25 WHERE sku = 'PRD-006'"),
      env.DB.prepare("DELETE FROM pos_transactions"),
    ]);

    return Response.json({
      success: true,
      message: "Data demo POS berhasil direset.",
    });
  } catch (err) {
    return Response.json(
      {
        success: false,
        message: "Gagal reset data demo.",
        error: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
