interface Env {
  DB: D1Database;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
        const body = (await context.request.json()) as {
      name?: string;
      email?: string;
      whatsapp?: string;
      service?: string;
      service_interest?: string;
      message?: string;
    };

    const name = body.name?.trim().slice(0, 100) || "";
    const email = body.email?.trim().slice(0, 150) || "";
    const whatsapp = body.whatsapp?.trim().slice(0, 30) || "";
    const service = (body.service_interest || body.service || "").trim().slice(0, 100);
    const message = body.message?.trim().slice(0, 2000) || "";

    if (!name || !service || (!email && !whatsapp)) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Nama, layanan, dan email atau WhatsApp wajib diisi.",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const result = await context.env.DB.prepare(
      `INSERT INTO leads (name, email, whatsapp, service_interest, message)
       VALUES (?, ?, ?, ?, ?)`
    )
      .bind(name, email || null, whatsapp, service, message)
      .run();

    
    try {
      const env = context.env as any;
      await env.EMAIL.send({
        from: "notif@widyara.my.id",
        to: env.NOTIFY_EMAIL,
        subject: `Pesan baru dari ${name.replace(/[\r\n]+/g, " ")}`,
        text: [
          `Nama: ${name}`,
          `Email: ${email || "-"}`,
          `WhatsApp: ${whatsapp || "-"}`,
          `Layanan: ${service}`,
          "",
          message || "(tanpa pesan)",
        ].join("\n"),
      });
    } catch (err) {
      console.error("notifikasi email gagal:", err);
    }
    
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
