interface Env {
  DB: D1Database;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const body = (await context.request.json()) as {
      username?: string;
      password?: string;
    };

    const username = body.username?.trim().toLowerCase();
    const password = body.password?.trim();

    if (username === "demo" && password === "demo") {
      return new Response(
        JSON.stringify({
          authenticated: true,
          role: "kasir_demo",
          user: "Demo Operator",
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    return new Response(
      JSON.stringify({
        authenticated: false,
        message: "Username atau password salah. Gunakan: demo / demo",
      }),
      {
        status: 401,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch {
    return new Response(
      JSON.stringify({ authenticated: false, message: "Format request tidak valid" }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
};
