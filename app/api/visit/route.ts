import { list, put } from "@vercel/blob";
import { createHmac, timingSafeEqual } from "crypto";

// Visit log for the shared study hubs and apps.
//   POST  {name, app, ts}   one line per browser session, sent by lib/visitor.ts (sendBeacon)
//   GET   with header x-view-key: <VISIT_VIEW_KEY>   owner's summary (bookmark: /api/visit#key=...)
// Each visit is one tiny blob whose pathname carries the data, so the summary needs
// only list() calls: visits/<store tag>/<yyyy-mm-dd>/<ts>~<app>~<name>~<rand>.json
// Only a first name, the app and the time are kept. No IP address, no device details.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} '’-]*$/u;
const APP_RE = /^[A-Za-z0-9][A-Za-z0-9 ._-]{0,39}$/;

function cleanName(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const name = raw.normalize("NFC").replace(/\s+/g, " ").trim();
  const length = Array.from(name).length;
  if (length < 1 || length > 24) return null;
  return NAME_RE.test(name) ? name : null;
}

function prefix(): string | null {
  const secret = process.env.BLOB_READ_WRITE_TOKEN;
  if (!secret) return null;
  return `visits/${createHmac("sha256", secret).update("visit-log-v1").digest("hex").slice(0, 24)}`;
}

function sgDay(ts: number): string {
  return new Date(ts + 8 * 3600_000).toISOString().slice(0, 10);
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function POST(req: Request) {
  const root = prefix();
  if (!root) return new Response(null, { status: 204, headers: CORS });
  try {
    const text = await req.text();
    if (text.length > 400) return new Response(null, { status: 204, headers: CORS });
    const body = JSON.parse(text) as { name?: unknown; app?: unknown };
    const name = cleanName(body.name);
    const app = typeof body.app === "string" && APP_RE.test(body.app.trim()) ? body.app.trim() : null;
    if (name && app) {
      const ts = Date.now();
      const rand = Math.random().toString(36).slice(2, 8);
      const key = `${root}/${sgDay(ts)}/${ts}~${encodeURIComponent(app)}~${encodeURIComponent(name)}~${rand}.json`;
      await put(key, "1", {
        access: process.env.BLOB_ACCESS === "private" ? "private" : "public",
        addRandomSuffix: false,
        contentType: "application/json",
      } as Parameters<typeof put>[2]);
    }
  } catch {
    /* a failed log line must never surface to the visitor */
  }
  return new Response(null, { status: 204, headers: CORS });
}

type Visit = { ts: number; app: string; name: string };

async function loadVisits(root: string): Promise<{ visits: Visit[]; truncated: boolean }> {
  const visits: Visit[] = [];
  let cursor: string | undefined;
  let pages = 0;
  do {
    const page = await list({ prefix: `${root}/`, limit: 1000, cursor });
    for (const blob of page.blobs) {
      const file = blob.pathname.split("/").pop() ?? "";
      const parts = file.replace(/\.json$/, "").split("~");
      if (parts.length < 4) continue;
      const ts = Number(parts[0]);
      if (!Number.isFinite(ts)) continue;
      try {
        visits.push({ ts, app: decodeURIComponent(parts[1]), name: decodeURIComponent(parts[2]) });
      } catch {
        /* skip a malformed line */
      }
    }
    cursor = page.hasMore ? page.cursor : undefined;
    pages++;
  } while (cursor && pages < 20);
  return { visits, truncated: !!cursor };
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

function when(ts: number): string {
  return new Date(ts + 8 * 3600_000).toISOString().slice(0, 16).replace("T", " ");
}

function keyOk(given: string | null): boolean {
  const want = process.env.VISIT_VIEW_KEY;
  if (!want || want.length < 16 || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(want);
  return a.length === b.length && timingSafeEqual(a, b);
}

const SHELL = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Not found</title></head><body><p id="m">Not found</p><script>
(async function(){var m=/(?:^|[#&])key=([^&]+)/.exec(location.hash);if(!m)return;try{var r=await fetch(location.pathname,{headers:{"x-view-key":decodeURIComponent(m[1])},cache:"no-store"});if(!r.ok)return;var t=await r.text();document.open();document.write(t);document.close();}catch(e){}})();
</script></body></html>`;

export async function GET(req: Request) {
  // The key travels in a request header, never in the address: the owner's bookmark is
  // /api/visit#key=..., and the small page below reads the fragment and asks again with it.
  const given = req.headers.get("x-view-key");
  if (given === null) return new Response(SHELL, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
  if (!keyOk(given)) return new Response("Not found", { status: 404 });
  const root = prefix();
  if (!root) return new Response("Storage is not configured.", { status: 503 });
  const { visits, truncated } = await loadVisits(root);
  visits.sort((x, y) => y.ts - x.ts);

  const people = new Map<string, { name: string; count: number; last: number; first: number; days: Set<string>; apps: Map<string, number> }>();
  for (const v of visits) {
    const id = v.name.toLocaleLowerCase();
    let p = people.get(id);
    if (!p) people.set(id, (p = { name: v.name, count: 0, last: v.ts, first: v.ts, days: new Set(), apps: new Map() }));
    p.count++;
    p.last = Math.max(p.last, v.ts);
    p.first = Math.min(p.first, v.ts);
    p.days.add(sgDay(v.ts));
    p.apps.set(v.app, (p.apps.get(v.app) ?? 0) + 1);
  }
  const rows = [...people.values()].sort((x, y) => y.last - x.last);
  const peopleHtml = rows
    .map((p) => {
      const apps = [...p.apps.entries()].sort((x, y) => y[1] - x[1]).map(([a, n]) => `${esc(a)}${n > 1 ? ` ×${n}` : ""}`).join(", ");
      return `<tr><td><b>${esc(p.name)}</b></td><td>${p.count}</td><td>${p.days.size}</td><td>${when(p.last)}</td><td>${when(p.first)}</td><td class="apps">${apps}</td></tr>`;
    })
    .join("");
  const recentHtml = visits.slice(0, 200).map((v) => `<tr><td>${when(v.ts)}</td><td>${esc(v.name)}</td><td>${esc(v.app)}</td></tr>`).join("");

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Study Hub visits</title>
<style>body{font:15px/1.45 system-ui,sans-serif;margin:0;padding:16px;background:#0f1412;color:#e8efe9}h1{font-size:20px;margin:0 0 4px}h2{font-size:16px;margin:24px 0 8px}p{color:#9fb0a5;margin:0 0 12px}
.wrap{overflow-x:auto}table{border-collapse:collapse;width:100%;min-width:520px}th,td{text-align:left;padding:7px 10px;border-bottom:1px solid #26302b;white-space:nowrap}th{color:#9fb0a5;font-weight:600;font-size:13px}td.apps{white-space:normal;min-width:220px;color:#c7d3cb}</style></head><body>
<h1>Study Hub visits</h1><p>${rows.length} name${rows.length === 1 ? "" : "s"}, ${visits.length} visit${visits.length === 1 ? "" : "s"}${truncated ? " (oldest not shown)" : ""}. One visit = one browser session in one app or hub. Times are Singapore time.</p>
<h2>By name</h2><div class="wrap"><table><tr><th>Name</th><th>Visits</th><th>Days</th><th>Last seen</th><th>First seen</th><th>Opened</th></tr>${peopleHtml || '<tr><td colspan="6">No visits yet.</td></tr>'}</table></div>
<h2>Latest 200</h2><div class="wrap"><table><tr><th>When</th><th>Name</th><th>App</th></tr>${recentHtml}</table></div></body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
}
