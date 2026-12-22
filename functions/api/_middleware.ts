const LIMIT_PER_MIN = 20;

export async function onRequest(context: any) {
  const { request, next } = context;

  // Hanya batasi request yang menulis data / berat
  const method = request.method.toUpperCase();
  const path = new URL(request.url).pathname;
  const protectedPaths = ["/api/pos/checkout", "/api/pos/reset", "/api/leads", "/api/chat"];
  const isProtected = method === "POST" && protectedPaths.some((p) => path === p);

  if (!isProtected) return next();

  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const minute = Math.floor(Date.now() / 60000);
  const cacheKey = `https://ratelimit.local/${ip}/${minute}`;
  const cache = caches.default;

  let count = 0;
  const cached = await cache.match(new Request(cacheKey));
  if (cached) {
    count = Number(await cached.text()) || 0;
  }

  if (count >= LIMIT_PER_MIN) {
    return Response.json(
      { success: false, message: "Terlalu banyak permintaan. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  await cache.put(
    new Request(cacheKey),
    new Response(String(count + 1), {
      headers: { "Cache-Control": "max-age=60" },
    })
  );

  return next();
}
