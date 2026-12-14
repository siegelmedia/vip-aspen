/**
 * The vip-aspen site Worker. Static files are served straight from ./dist; only
 * /api/* reaches this script (see run_worker_first in wrangler.jsonc).
 *
 *   GET  /api/photo-availability  dates blocked on Tatiana's shared calendar
 *   POST /api/photo-inquiry       emails a photoshoot inquiry through Resend
 *
 * Settings (Cloudflare dashboard: Workers & Pages, vip-aspen, Settings,
 * Variables and Secrets, as secrets):
 *   PHOTO_CALENDAR_ICS  the calendar's private iCal address (Google Calendar:
 *                       Settings, the calendar, "Secret address in iCal format")
 *   RESEND_API_KEY      a Resend API key that can send from vipaspen.com
 *   INQUIRY_TO          optional, comma-separated; default info@vipaspen.com
 *
 * Without PHOTO_CALENDAR_ICS no dates are blocked; without RESEND_API_KEY the
 * inquiry endpoint answers 503 and the form offers WhatsApp with the details.
 */

const TZ = "America/Denver";
const DAY = 86400000;
const PACKAGES = {
  express: "Express Photoshoot (1 hour) - $1,250",
  editorial: "Editorial Experience (2 hours) - $3,000",
  "vip-full-day": "VIP Full-Day Coverage - $7,500",
  unsure: "Not sure yet",
};

const json = (body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra },
  });

/** YYYY-MM-DD for an instant, on Aspen's calendar. */
const aspenDate = (ms) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(ms);

const ymd = (d) => d.toISOString().slice(0, 10);

/** Unfolds an .ics file and returns each VEVENT as { DTSTART: {value, params}, ... }. */
function parseEvents(ics) {
  const lines = ics.replace(/\r?\n[ \t]/g, "").split(/\r?\n/);
  const events = [];
  let cur = null;
  for (const line of lines) {
    if (line === "BEGIN:VEVENT") cur = {};
    else if (line === "END:VEVENT") {
      if (cur) events.push(cur);
      cur = null;
    } else if (cur) {
      const i = line.indexOf(":");
      if (i < 0) continue;
      const [name, ...params] = line.slice(0, i).split(";");
      cur[name.toUpperCase()] = { value: line.slice(i + 1), params: params.join(";") };
    }
  }
  return events;
}

/**
 * The first and last blocked day of an event, as YYYY-MM-DD. All-day events end
 * the day before DTEND; timed events block every Aspen day they touch.
 */
function eventDays(ev) {
  const s = ev.DTSTART?.value;
  if (!s) return null;
  const e = ev.DTEND?.value;
  if (/^\d{8}$/.test(s)) {
    const start = new Date(`${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}T00:00:00Z`);
    const end = e && /^\d{8}$/.test(e)
      ? new Date(new Date(`${e.slice(0, 4)}-${e.slice(4, 6)}-${e.slice(6, 8)}T00:00:00Z`).getTime() - DAY)
      : start;
    return [ymd(start), ymd(end < start ? start : end)];
  }
  // UTC times ("...Z") are converted to Aspen's date. Local times (TZID=...) are
  // already wall-clock times, so their own date is used as written.
  const parse = (v) => {
    const m = v && v.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)$/);
    return m ? { ms: Date.parse(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}Z`), utc: m[7] === "Z" } : null;
  };
  const a = parse(s);
  if (!a) return null;
  const b = parse(e) || a;
  const day = (t) => (t.utc ? aspenDate(t.ms) : ymd(new Date(t.ms)));
  const endT = { ms: Math.max(a.ms, b.ms - 1000), utc: b.utc };
  return [day(a), day(endT)];
}

/** Every blocked day from today to a year out, sorted. */
function blockedDates(ics) {
  const today = aspenDate(Date.now());
  const horizon = ymd(new Date(Date.now() + 400 * DAY));
  const out = new Set();
  for (const ev of parseEvents(ics)) {
    if ((ev.STATUS?.value || "").toUpperCase() === "CANCELLED") continue;
    if ((ev.TRANSP?.value || "").toUpperCase() === "TRANSPARENT") continue; // "Show as: Free"
    const span = eventDays(ev);
    if (!span) continue;
    let [a, b] = span;
    if (b < today || a > horizon) continue;
    if (a < today) a = today;
    if (b > horizon) b = horizon;
    for (let d = new Date(`${a}T00:00:00Z`); ymd(d) <= b; d = new Date(d.getTime() + DAY)) out.add(ymd(d));
  }
  return [...out].sort();
}

async function availability(env) {
  if (!env.PHOTO_CALENDAR_ICS) return json({ dates: [], configured: false }, 200, { "cache-control": "public, max-age=300" });
  try {
    const res = await fetch(env.PHOTO_CALENDAR_ICS, { cf: { cacheTtl: 600, cacheEverything: true } });
    if (!res.ok) throw new Error(`calendar ${res.status}`);
    const dates = blockedDates(await res.text());
    return json({ dates, configured: true }, 200, { "cache-control": "public, max-age=600" });
  } catch (err) {
    console.error("availability", err);
    return json({ dates: [], configured: true, error: "calendar-unreachable" }, 200, { "cache-control": "public, max-age=60" });
  }
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

async function inquiry(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "bad-request" }, 400);
  }
  if (clean(body.company, 200)) return json({ ok: true }); // honeypot: bots fill the hidden field
  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const date = clean(body.date, 10);
  const pkg = PACKAGES[clean(body.package, 20)] ? clean(body.package, 20) : "unsure";
  const notes = clean(body.notes, 2000);
  if (!name || (!email && !phone)) return json({ ok: false, error: "missing-fields" }, 400);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: "bad-email" }, 400);
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) return json({ ok: false, error: "bad-date" }, 400);
  if (!env.RESEND_API_KEY) return json({ ok: false, error: "not-configured" }, 503);

  const when = date
    ? new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })
    : "Flexible / not chosen";
  const rows = [
    ["Requested date", when],
    ["Package", PACKAGES[pkg]],
    ["Name", name],
    ["Email", email || "-"],
    ["Phone", phone || "-"],
    ["Notes", notes || "-"],
  ];
  const html = `<h2 style="font-family:Georgia,serif">New Aspen photoshoot inquiry</h2>
<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#777;vertical-align:top">${k}</td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>
<p style="font-family:Arial,sans-serif;font-size:12px;color:#999">Sent from vipaspen.com/aspen-photographer. Reply to this email to answer the client directly.</p>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const to = (env.INQUIRY_TO || "info@vipaspen.com").split(",").map((s) => s.trim()).filter(Boolean);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: "VIP Aspen Photoshoots <noreply@vipaspen.com>",
      to,
      subject: `Photoshoot inquiry: ${name}, ${date || "date flexible"}, ${PACKAGES[pkg].split(" -")[0]}`,
      html,
      text,
      ...(email ? { reply_to: email } : {}),
    }),
  });
  if (!res.ok) {
    console.error("resend", res.status, await res.text());
    return json({ ok: false, error: "send-failed" }, 502);
  }
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/photo-availability" && request.method === "GET") return availability(env);
    if (pathname === "/api/photo-inquiry") {
      if (request.method !== "POST") return json({ ok: false }, 405, { allow: "POST" });
      return inquiry(request, env);
    }
    if (pathname.startsWith("/api/")) return json({ ok: false, error: "not-found" }, 404);
    return env.ASSETS.fetch(request);
  },
};
