export async function onRequest({ request, env, params, next }) {
  const slug = String(params.slug || "");

  // Let Pages serve real static files (for example /dashboard.html) and
  // reserve this handler for extension-free short-link slugs.
  if (slug.includes(".") || !/^[a-zA-Z0-9_-]{3,40}$/.test(slug)) {
    return next();
  }
  if (!env.DB) {
    return new Response("Not found", { status: 404 });
  }

  const link = await env.DB.prepare(
    "SELECT id, destination_url, is_active, expires_at FROM links WHERE slug = ?"
  ).bind(slug).first();

  if (!link || !link.is_active || (link.expires_at && Date.parse(link.expires_at) <= Date.now())) {
    return new Response("This Smolr link is unavailable.", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const referrer = request.headers.get("Referer") || null;
  const country = request.cf?.country || null;
  const ua = request.headers.get("User-Agent") || "";
  const device = /mobile|android|iphone/i.test(ua)
    ? "mobile"
    : /ipad|tablet/i.test(ua) ? "tablet" : "desktop";

  await env.DB.prepare(
    "INSERT INTO click_events (link_id, referrer, country, device_type) VALUES (?, ?, ?, ?)"
  ).bind(link.id, referrer, country, device).run();

  return Response.redirect(link.destination_url, 302);
}
