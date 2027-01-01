// Website inquiry form → Bespoke MKTG Leads database in Notion.
// Runs on Netlify only. NOTION_TOKEN (secret) and NOTION_LEADS_DATA_SOURCE_ID
// are set in the Netlify project's environment variables, never in this repo.

const NOTION_VERSION = "2025-09-03";
const SERVICES = new Set(["Promotional Director", "Website", "Chatbot", "Events / Experiential", "AI Consulting", "Other"]);
const ALLOWED_HOSTS = /^(www\.)?bespoke-mktg\.com$|^([a-z0-9-]+--)?bespokemktg\.netlify\.app$|^localhost(:\d+)?$/;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";

const text = (content: string) => ({ rich_text: content ? [{ type: "text", text: { content } }] : [] });

export default async (req: Request) => {
  if (req.method !== "POST") return json(405, { ok: false });

  const origin = req.headers.get("origin");
  if (origin) {
    try {
      if (!ALLOWED_HOSTS.test(new URL(origin).host)) return json(403, { ok: false });
    } catch {
      return json(403, { ok: false });
    }
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json(400, { ok: false, error: "bad_request" });
  }

  // Bots fill the hidden field or submit instantly. Pretend it worked and drop it.
  const elapsed = Number(body.elapsed) || 0;
  if (clean(body.website, 200) || elapsed < 2500) return json(200, { ok: true });

  const name = clean(body.name, 120);
  const business = clean(body.business, 160);
  const email = clean(body.email, 160).toLowerCase();
  const phone = clean(body.phone, 40);
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 1900) : "";
  const page = clean(body.page, 80);
  const service = clean(body.service, 40);

  const emailOk = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !message || (!email && !phone) || !emailOk) return json(422, { ok: false, error: "missing" });

  const token = process.env.NOTION_TOKEN;
  const dataSource = process.env.NOTION_LEADS_DATA_SOURCE_ID;
  if (!token || !dataSource) return json(500, { ok: false, error: "not_configured" });

  const properties: Record<string, unknown> = {
    Name: { title: [{ type: "text", text: { content: name } }] },
    Business: text(business),
    Message: text(page ? `${message}\n\nSent from: ${page}` : message),
    Source: { select: { name: "Website form" } },
  };
  if (email) properties.Email = { email };
  if (phone) properties["Phone"] = { phone_number: phone };
  if (SERVICES.has(service)) properties.Service = { multi_select: [{ name: service }] };

  const res = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      authorization: `Bearer ${token}`,
      "notion-version": NOTION_VERSION,
      "content-type": "application/json",
    },
    body: JSON.stringify({ parent: { type: "data_source_id", data_source_id: dataSource }, properties }),
  });

  if (!res.ok) {
    const detail = await res.text();
    console.error("Notion rejected the lead", res.status, detail.slice(0, 500));
    return json(502, { ok: false, error: "notion", status: res.status });
  }
  return json(200, { ok: true });
};
