
interface Env {
  DEMO_USERNAME: string;
  DEMO_PASSWORD: string;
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

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const { request, env } = context;

    if (request.method !== "POST") {
      return jsonResponse(
        { authenticated: false, message: "Method tidak diizinkan" },
        405
      );
    }

    const contentType = request.headers.get("Content-Type") || "";

    if (!contentType.includes("application/json")) {
      return jsonResponse(
        { authenticated: false, message: "Content-Type harus JSON" },
        415
      );
    }

    const body = (await request.json()) as {
      username?: unknown;
      password?: unknown;
    };

    if (
      typeof body.username !== "string" ||
      typeof body.password !== "string"
    ) {
      return jsonResponse(
        { authenticated: false, message: "Format request tidak valid" },
        400
      );
    }

    const username = body.username.trim().toLowerCase();
    const password = body.password;

    if (username.length > 100 || password.length > 200) {
      return jsonResponse(
        { authenticated: false, message: "Login tidak valid" },
        400
      );
    }

    if (!env.DEMO_USERNAME || !env.DEMO_PASSWORD) {
      return jsonResponse(
        {
          authenticated: false,
          message: "Login demo belum dikonfigurasi",
        },
        503
      );
    }

    const validUsername =
      username === env.DEMO_USERNAME.trim().toLowerCase();

    const validPassword = password === env.DEMO_PASSWORD;

    if (validUsername && validPassword) {
      return jsonResponse(
        {
          authenticated: true,
          role: "kasir_demo",
          user: "Demo Operator",
        },
        200
      );
    }

    return jsonResponse(
      {
        authenticated: false,
        message: "Username atau password salah",
      },
      401
    );
  } catch {
    return jsonResponse(
      { authenticated: false, message: "Format request tidak valid" },
      400
    );
  }
};
