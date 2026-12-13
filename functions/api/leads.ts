interface Env {
  DB: D1Database;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const body = (await context.request.json()) as {
      name?: string;
      email?: string;
      whatsapp?: string;
      service_interest?: string;
      message?: string;
    };

    if (!body.name?.trim() || !body.whatsapp?.trim() || !body.service_interest?.trim()) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Nama, WhatsApp, dan layanan yang diminati wajib diisi.",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const result = await context.env.DB.prepare(
      `INSERT INTO leads (name, email, whatsapp, service_interest, message)
       VALUES (?, ?, ?, ?, ?)`
    )
      .bind(
        body.name.trim(),
        body.email?.trim() || null,
        body.whatsapp.trim(),
        body.service_interest.trim(),
        body.message?.trim() || ""
      )
      .run();

    return new Response(
      JSON.stringify({
        success: true,
        id: result.meta.last_row_id,
        message: "Data berhasil disimpan ke database.",
      }),
      { status: 201, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        success: false,
        message: "Gagal menyimpan data lead.",
        error: err instanceof Error ? err.message : "Unknown error",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};
