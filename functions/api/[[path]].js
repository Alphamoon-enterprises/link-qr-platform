const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
});
const fail = (message, status = 400) => json({ error: message }, status);
const b64url = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
const fromB64url = (value) => Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((value.length + 3) % 4)), c => c.charCodeAt(0));
const randomId = () => crypto.randomUUID().replace(/-/g, "");
const randomSlug = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return Array.from(bytes, b => "0123456789abcdefghijklmnopqrstuvwxyz"[b % 36]).join("");
};
async function digest(value) {
  return b64url(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
}
async function sign(value, secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value)));
}
async function sessionCookie(userId, env) {
  const expires = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7;
  const payload = userId + "." + expires;
  const token = payload + "." + await sign(payload, env.SESSION_SECRET);
  return "smolr_session=" + token + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800";
}
async function currentUser(request, env) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/(?:^|;\s*)smolr_session=([^;]+)/);
  if (!match || !env.SESSION_SECRET) return null;
  const parts = match[1].split(".");
  if (parts.length !== 3 || Number(parts[1]) < Math.floor(Date.now() / 1000)) return null;
  const expected = await sign(parts[0] + "." + parts[1], env.SESSION_SECRET);
  if (expected !== parts[2]) return null;
  return env.DB.prepare("SELECT id, email, name, picture, created_at FROM users WHERE id = ?").bind(parts[0]).first();
}
async function requireUser(request, env) {
  const user = await currentUser(request, env);
  return user || null;
}
async function googleUser(credential, env) {
  if (!env.GOOGLE_CLIENT_ID) throw new Error("Google sign-in is not configured yet.");
  const response = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(credential));
  if (!response.ok) throw new Error("Google credential could not be verified.");
  const data = await response.json();
  if (data.aud !== env.GOOGLE_CLIENT_ID || data.email_verified !== "true" || !data.sub || !data.email) {
    throw new Error("Google account verification failed.");
  }
  return { sub: data.sub, email: data.email.toLowerCase(), name: data.name || data.email, picture: data.picture || null };
}
function validDestination(value) {
  try { const u = new URL(value); return (u.protocol === "https:" || u.protocol === "http:") && value.length <= 2048; }
  catch { return false; }
}
function slugValid(value) { return /^[a-zA-Z0-9_-]{3,40}$/.test(value); }
async function userFromApiKey(request, env) {
  const header = request.headers.get("Authorization") || "";
  const match = header.match(/^Bearer\s+(smr_[A-Za-z0-9_-]+)$/);
  if (!match) return null;
  const keyHash = await digest(match[1]);
  const row = await env.DB.prepare("SELECT user_id, id FROM api_keys WHERE key_hash = ?").bind(keyHash).first();
  if (!row) return null;
  await env.DB.prepare("UPDATE api_keys SET last_used_at = CURRENT_TIMESTAMP WHERE id = ?").bind(row.id).run();
  return env.DB.prepare("SELECT id, email, name FROM users WHERE id = ?").bind(row.user_id).first();
}
async function createLink(userId, body, env) {
  const destination = String(body.destination_url || "").trim();
  if (!validDestination(destination)) throw new Error("Enter a valid http:// or https:// destination URL (maximum 2,048 characters).");
  let slug = String(body.slug || "").trim();
  if (slug && !slugValid(slug)) throw new Error("Custom aliases must be 3–40 letters, numbers, hyphens or underscores.");
  if (!slug) {
    for (let i = 0; i < 5; i++) {
      const candidate = randomSlug();
      const exists = await env.DB.prepare("SELECT 1 FROM links WHERE slug = ?").bind(candidate).first();
      if (!exists) { slug = candidate; break; }
    }
    if (!slug) throw new Error("Could not allocate a short code. Please try again.");
  }
  const id = randomId();
  try {
    await env.DB.prepare("INSERT INTO links (id, user_id, slug, destination_url, title, expires_at, group_id, campaign_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(id, userId, slug, destination, String(body.title || "").slice(0, 100) || null, body.expires_at || null, body.group_id || null, body.campaign_id || null).run();
  } catch (e) {
    if (String(e).includes("UNIQUE")) throw new Error("That short alias is already taken.");
    throw e;
  }
  return env.DB.prepare("SELECT id, slug, destination_url, title, is_active, expires_at, created_at FROM links WHERE id = ?").bind(id).first();
}
async function apiV1(request, env, path) {
  const user = await userFromApiKey(request, env);
  if (!user) return fail("A valid API key is required in the Authorization: Bearer header.", 401);
  const method = request.method;
  if (path === "/api/v1/links" && method === "GET") {
    const rows = await env.DB.prepare("SELECT id, slug, destination_url, title, is_active, expires_at, created_at FROM links WHERE user_id = ? ORDER BY created_at DESC LIMIT 100").bind(user.id).all();
    return json({ data: rows.results });
  }
  if (path === "/api/v1/links" && method === "POST") {
    const body = await request.json().catch(() => ({}));
    for (const [field, table] of [["group_id","link_groups"],["campaign_id","campaigns"]]) {
      if (body[field]) {
        const owned = await env.DB.prepare("SELECT id FROM " + table + " WHERE id=? AND user_id=?").bind(body[field],user.id).first();
        if (!owned) return fail("Selected " + field.replace("_id","") + " does not belong to this account.");
      }
    }
    try {
      const link = await createLink(user.id, body, env);
      return json({ data: { ...link, short_url: new URL("/s/" + link.slug, request.url).toString() } }, 201);
    } catch (e) { return fail(e.message); }
  }
  return fail("API endpoint not found.", 404);
}
export async function onRequest({ request, env }) {
  if (!env.DB) return fail("Database is not configured. Create the D1 database and bind it as DB.", 503);
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/$/, "") || "/";
  if (path.startsWith("/api/v1/")) return apiV1(request, env, path);
  if (path === "/api/health" && request.method === "GET") return json({ ok: true, service: "smolr-api", version: "0.1.0" });
  if (path === "/api/auth/google" && request.method === "POST") {
    const body = await request.json().catch(() => ({}));
    if (!body.credential) return fail("Google credential is required.");
    try {
      const google = await googleUser(body.credential, env);
      const existing = await env.DB.prepare("SELECT id FROM users WHERE google_sub = ? OR email = ?").bind(google.sub, google.email).first();
      const userId = existing?.id || randomId();
      await env.DB.prepare(`INSERT INTO users (id, google_sub, email, name, picture)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(google_sub) DO UPDATE SET email=excluded.email, name=excluded.name, picture=excluded.picture, updated_at=CURRENT_TIMESTAMP`)
        .bind(userId, google.sub, google.email, google.name, google.picture).run();
      const user = await env.DB.prepare("SELECT id, email, name, picture FROM users WHERE id = ?").bind(userId).first();
      return json({ user }, 200, { "set-cookie": await sessionCookie(userId, env) });
    } catch (e) { return fail(e.message, 401); }
  }
  if (path === "/api/auth/logout" && request.method === "POST") return json({ ok: true }, 200, { "set-cookie": "smolr_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0" });
  if (path === "/api/me" && request.method === "GET") {
    const user = await requireUser(request, env);
    return user ? json({ user }) : fail("Sign-in required.", 401);
  }
  const user = await requireUser(request, env);
  if (!user) return fail("Sign-in required.", 401);
  if (path === "/api/links" && request.method === "GET") {
    const rows = await env.DB.prepare(`SELECT l.id, l.slug, l.destination_url, l.title, l.is_active, l.expires_at, l.created_at, l.group_id, l.campaign_id, g.name AS group_name, c.name AS campaign_name,
      (SELECT COUNT(*) FROM click_events ce WHERE ce.link_id = l.id) AS clicks
      FROM links l LEFT JOIN link_groups g ON g.id=l.group_id LEFT JOIN campaigns c ON c.id=l.campaign_id WHERE l.user_id = ? ORDER BY l.created_at DESC LIMIT 200`).bind(user.id).all();
    return json({ data: rows.results });
  }
  if (path === "/api/links" && request.method === "POST") {
    const body = await request.json().catch(() => ({}));
    for (const [field, table] of [["group_id","link_groups"],["campaign_id","campaigns"]]) {
      if (body[field]) {
        const owned = await env.DB.prepare("SELECT id FROM " + table + " WHERE id=? AND user_id=?").bind(body[field],user.id).first();
        if (!owned) return fail("Selected " + field.replace("_id","") + " does not belong to this account.");
      }
    }
    try { const link = await createLink(user.id, body, env); const short_url = new URL("/s/" + encodeURIComponent(link.slug), request.url).toString(); return json({ data: { ...link, short_url } }, 201); }
    catch (e) { return fail(e.message); }
  }
  const linkMatch = path.match(/^\/api\/links\/([a-f0-9]+)$/);
  if (linkMatch) {
    const link = await env.DB.prepare("SELECT id FROM links WHERE id = ? AND user_id = ?").bind(linkMatch[1], user.id).first();
    if (!link) return fail("Link not found.", 404);
    if (request.method === "PATCH") {
      const body = await request.json().catch(() => ({}));
      if (body.destination_url !== undefined && !validDestination(body.destination_url)) return fail("Invalid destination URL.");
      if (body.slug !== undefined && !slugValid(body.slug)) return fail("Invalid alias.");
      for (const [field, table] of [["group_id","link_groups"],["campaign_id","campaigns"]]) {
        if (body[field]) {
          const owned = await env.DB.prepare("SELECT id FROM " + table + " WHERE id=? AND user_id=?").bind(body[field],user.id).first();
          if (!owned) return fail("Selected " + field.replace("_id","") + " does not belong to this account.");
        }
      }
      if (body.expires_at) {
        const expiry = Date.parse(body.expires_at);
        if (!Number.isFinite(expiry) || expiry <= Date.now()) return fail("Expiry must be a valid future date and time.");
      }
      try {
        await env.DB.prepare(`UPDATE links SET
          destination_url=CASE WHEN ? THEN ? ELSE destination_url END,
          slug=CASE WHEN ? THEN ? ELSE slug END,
          title=CASE WHEN ? THEN ? ELSE title END,
          is_active=CASE WHEN ? THEN ? ELSE is_active END,
          expires_at=CASE WHEN ? THEN ? ELSE expires_at END,
          group_id=CASE WHEN ? THEN ? ELSE group_id END,
          campaign_id=CASE WHEN ? THEN ? ELSE campaign_id END,
          updated_at=CURRENT_TIMESTAMP
          WHERE id=? AND user_id=?`)
          .bind(
            body.destination_url !== undefined ? 1 : 0, body.destination_url ?? null,
            body.slug !== undefined ? 1 : 0, body.slug ?? null,
            body.title !== undefined ? 1 : 0, body.title ?? null,
            body.is_active !== undefined ? 1 : 0, body.is_active ? 1 : 0,
            body.expires_at !== undefined ? 1 : 0, body.expires_at || null,
            body.group_id !== undefined ? 1 : 0, body.group_id || null,
            body.campaign_id !== undefined ? 1 : 0, body.campaign_id || null,
            link.id, user.id
          ).run();
      } catch { return fail("Alias is already in use."); }
      return json({ data: await env.DB.prepare("SELECT * FROM links WHERE id = ?").bind(link.id).first() });
    }
    if (request.method === "DELETE") {
      await env.DB.prepare("DELETE FROM links WHERE id = ? AND user_id = ?").bind(link.id, user.id).run();
      return json({ ok: true });
    }
  }
  const organisationMatch = path.match(/^\/api\/(groups|campaigns)(?:\/([a-f0-9]+))?$/);
  if (organisationMatch) {
    const table = organisationMatch[1] === "groups" ? "link_groups" : "campaigns";
    const kind = organisationMatch[1] === "groups" ? "group" : "campaign";
    const itemId = organisationMatch[2];
    if (request.method === "GET" && !itemId) {
      const rows = await env.DB.prepare("SELECT id, name, created_at FROM " + table + " WHERE user_id=? ORDER BY name COLLATE NOCASE").bind(user.id).all();
      return json({ data: rows.results });
    }
    if (request.method === "POST" && !itemId) {
      const body = await request.json().catch(() => ({}));
      const name = String(body.name || "").trim().slice(0, 80);
      if (!name) return fail("A " + kind + " name is required.");
      const id = randomId();
      try { await env.DB.prepare("INSERT INTO " + table + " (id,user_id,name) VALUES (?,?,?)").bind(id,user.id,name).run(); }
      catch (e) { if (String(e).includes("UNIQUE")) return fail("That " + kind + " already exists."); throw e; }
      return json({ data: { id, name } }, 201);
    }
    if (request.method === "DELETE" && itemId) {
      const owned = await env.DB.prepare("SELECT id FROM " + table + " WHERE id=? AND user_id=?").bind(itemId,user.id).first();
      if (!owned) return fail(kind + " not found.",404);
      await env.DB.prepare("DELETE FROM " + table + " WHERE id=? AND user_id=?").bind(itemId,user.id).run();
      return json({ ok:true });
    }
  }
  if (path === "/api/qr" && request.method === "GET") {
    const rows = await env.DB.prepare(`SELECT q.id,q.link_id,q.campaign_id,q.label,q.content,q.qr_type,q.token,q.is_active,q.foreground,q.background,q.created_at,q.updated_at,c.name AS campaign_name,(SELECT COUNT(*) FROM qr_scan_events e WHERE e.qr_id=q.id) AS scans FROM qr_codes q LEFT JOIN campaigns c ON c.id=q.campaign_id WHERE q.user_id=? ORDER BY q.created_at DESC LIMIT 100`).bind(user.id).all();
    const origin = new URL(request.url).origin;
    return json({ data: rows.results.map(q => ({...q, qr_url:q.qr_type==="dynamic" ? origin+"/q/"+q.token : null})) });
  }
  if (path === "/api/qr" && request.method === "POST") {
    const body = await request.json().catch(() => ({}));
    const type = body.type === "dynamic" ? "dynamic" : "static";
    const content = String(body.content || "").trim();
    if (!content || content.length > 2048) return fail("QR content is required and must be under 2,048 characters.");
    if (type === "dynamic") { try { const u = new URL(content); if (!["http:","https:"].includes(u.protocol)) throw new Error(); } catch { return fail("Dynamic QR destinations must be valid HTTP or HTTPS URLs."); } }
    if (body.link_id) {
      const ownedLink = await env.DB.prepare("SELECT id FROM links WHERE id=? AND user_id=?").bind(body.link_id,user.id).first();
      if (!ownedLink) return fail("Selected link does not belong to this account.");
    }
    if (body.campaign_id) {
      const ownedCampaign = await env.DB.prepare("SELECT id FROM campaigns WHERE id=? AND user_id=?").bind(body.campaign_id,user.id).first();
      if (!ownedCampaign) return fail("Selected campaign does not belong to this account.");
    }
    const id = randomId(), token = type === "dynamic" ? b64url(crypto.getRandomValues(new Uint8Array(12))) : null;
    const foreground = /^#[0-9a-fA-F]{6}$/.test(body.foreground || "") ? body.foreground : "#172B35";
    const background = /^#[0-9a-fA-F]{6}$/.test(body.background || "") ? body.background : "#FFFFFF";
    await env.DB.prepare("INSERT INTO qr_codes (id,user_id,link_id,campaign_id,label,content,qr_type,token,is_active,foreground,background,updated_at) VALUES (?,?,?,?,?,?,?,?,1,?,?,CURRENT_TIMESTAMP)")
      .bind(id,user.id,body.link_id||null,body.campaign_id||null,String(body.label||"").slice(0,100)||null,content,type,token,foreground,background).run();
    const origin = new URL(request.url).origin;
    return json({ data:{id,content,label:body.label||null,qr_type:type,token,qr_url:token?origin+"/q/"+token:null,is_active:1,foreground,background,scans:0} },201);
  }
  const qrMatch = path.match(/^\/api\/qr\/([a-f0-9]+)$/);
  if (qrMatch && request.method === "PATCH") {
    const body = await request.json().catch(() => ({}));
    const current = await env.DB.prepare("SELECT * FROM qr_codes WHERE id=? AND user_id=?").bind(qrMatch[1],user.id).first();
    if (!current) return fail("QR code not found.",404);
    const content = body.content === undefined ? current.content : String(body.content||"").trim();
    if (current.qr_type !== "dynamic" && content !== current.content) return fail("Static QR content cannot be changed. Create a new QR code for different content.");
    if (!content || content.length > 2048) return fail("QR content is required and must be under 2,048 characters.");
    if (current.qr_type === "dynamic") { try { const u=new URL(content); if(!["http:","https:"].includes(u.protocol)) throw new Error(); } catch { return fail("Dynamic QR destinations must be valid HTTP or HTTPS URLs."); } }
    if (body.campaign_id) { const c=await env.DB.prepare("SELECT id FROM campaigns WHERE id=? AND user_id=?").bind(body.campaign_id,user.id).first(); if(!c)return fail("Selected campaign does not belong to this account."); }
    const label = body.label === undefined ? current.label : String(body.label||"").slice(0,100)||null;
    const campaign = body.campaign_id === undefined ? current.campaign_id : body.campaign_id||null;
    const active = body.is_active === undefined ? current.is_active : (body.is_active ? 1 : 0);
    await env.DB.prepare("UPDATE qr_codes SET label=?,content=?,campaign_id=?,is_active=?,updated_at=CURRENT_TIMESTAMP WHERE id=? AND user_id=?").bind(label,content,campaign,active,qrMatch[1],user.id).run();
    return json({ok:true});
  }
  const qrAnalyticsMatch = path.match(/^\/api\/qr\/([a-f0-9]+)\/analytics$/);
  if (qrAnalyticsMatch && request.method === "GET") {
    const owned = await env.DB.prepare("SELECT id FROM qr_codes WHERE id=? AND user_id=?").bind(qrAnalyticsMatch[1],user.id).first();
    if (!owned) return fail("QR code not found.",404);
    const total = await env.DB.prepare("SELECT COUNT(*) AS total FROM qr_scan_events WHERE qr_id=?").bind(qrAnalyticsMatch[1]).first();
    const recent = await env.DB.prepare("SELECT scanned_at,country,device_type,referrer FROM qr_scan_events WHERE qr_id=? ORDER BY scanned_at DESC LIMIT 20").bind(qrAnalyticsMatch[1]).all();
    return json({data:{total:total.total||0,recent:recent.results}});
  }
  if (qrMatch && request.method === "DELETE") {
    const result = await env.DB.prepare("DELETE FROM qr_codes WHERE id=? AND user_id=?").bind(qrMatch[1],user.id).run();
    if (!result.meta?.changes) return fail("QR code not found.",404);
    return json({ ok:true });
  }
  if (path === "/api/keys" && request.method === "GET") {
    const rows = await env.DB.prepare("SELECT id, name, key_prefix, last_used_at, created_at FROM api_keys WHERE user_id = ? ORDER BY created_at DESC").bind(user.id).all();
    return json({ data: rows.results });
  }
  if (path === "/api/keys" && request.method === "POST") {
    const body = await request.json().catch(() => ({}));
    const name = String(body.name || "My API key").slice(0, 60);
    const rawKey = "smr_" + b64url(crypto.getRandomValues(new Uint8Array(32)));
    const id = randomId();
    await env.DB.prepare("INSERT INTO api_keys (id, user_id, name, key_hash, key_prefix) VALUES (?, ?, ?, ?, ?)")
      .bind(id, user.id, name, await digest(rawKey), rawKey.slice(0, 12)).run();
    return json({ data: { id, name, key_prefix: rawKey.slice(0, 12), key: rawKey, warning: "Copy this key now. It cannot be shown again." } }, 201);
  }
  const keyMatch = path.match(/^\/api\/keys\/([a-f0-9]+)$/);
  if (keyMatch && request.method === "DELETE") {
    await env.DB.prepare("DELETE FROM api_keys WHERE id = ? AND user_id = ?").bind(keyMatch[1], user.id).run();
    return json({ ok: true });
  }
  if (path === "/api/analytics/summary" && request.method === "GET") {
    const summary = await env.DB.prepare(`SELECT COUNT(DISTINCT l.id) AS links,
      COALESCE(SUM((SELECT COUNT(*) FROM click_events c WHERE c.link_id=l.id)),0) AS clicks
      FROM links l WHERE l.user_id=?`).bind(user.id).first();
    return json({ data: summary });
  }
  return fail("API endpoint not found.", 404);
}
