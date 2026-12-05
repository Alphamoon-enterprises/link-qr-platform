export async function onRequest({ request, env, params }) {
  const token = String(params.token || "");
  if (!/^[A-Za-z0-9_-]{12,32}$/.test(token)) return new Response("Not found", { status: 404 });
  if (!env.DB) return new Response("Service unavailable", { status: 503 });
  const qr = await env.DB.prepare("SELECT id,content,is_active FROM qr_codes WHERE token=? AND qr_type='dynamic'").bind(token).first();
  if (!qr || !qr.is_active) return new Response("This Smolr QR code is unavailable.", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  let destination;
  try { destination = new URL(qr.content); if (!["http:","https:"].includes(destination.protocol)) throw new Error(); }
  catch { return new Response("This QR destination is invalid.", { status: 410 }); }
  const referrer = request.headers.get("Referer") || null;
  const country = request.cf?.country || null;
  const ua = request.headers.get("User-Agent") || "";
  const device = /ipad|tablet/i.test(ua) ? "tablet" : /mobile|android|iphone/i.test(ua) ? "mobile" : "desktop";
  await env.DB.prepare("INSERT INTO qr_scan_events (qr_id,referrer,country,device_type) VALUES (?,?,?,?)").bind(qr.id,referrer,country,device).run();
  return new Response(null,{status:302,headers:{"Location":destination.toString(),"Cache-Control":"no-store"}});
}
