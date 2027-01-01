// Runs after Netlify accepts a form submission (spam is filtered first) and adds the lead to Notion.
// Needs two environment variables in Netlify: NOTION_TOKEN and NOTION_LEADS_DATA_SOURCE_ID.
// If this fails, the submission is still saved in Netlify under Forms.

const sources = ["Referral", "Instagram", "Event", "Walk-in", "Other"];
const pages = ["Homepage", "Promotional Director"];
const clean = (value) => String(value ?? "").trim().slice(0, 1900);
const text = (value) => ({ rich_text: value ? [{ text: { content: value } }] : [] });

export function leadProperties(data) {
  const heard = clean(data.heard);
  const page = clean(data.page);
  const walkthrough = page === "Promotional Director";
  return {
    Name: { title: [{ text: { content: clean(data.name) || "No name given" } }] },
    Business: text(clean(data.business)),
    Email: { email: clean(data.email) || null },
    Phone: { phone_number: clean(data.phone) || null },
    Message: text(clean(data.message)),
    Stage: { status: { name: "New" } },
    Source: { select: { name: sources.includes(heard) ? heard : "Website form" } },
    ...(pages.includes(page) && { "Inquiry page": { select: { name: page } } }),
    ...(walkthrough && { Service: { multi_select: [{ name: "Promotional Director" }] } }),
    "Next step": text(walkthrough ? "Reply to set a time for their 30-minute walkthrough" : "Reply to their website form message"),
  };
}

export default {
  async formSubmitted(event) {
    const data = event.data ?? {};
    // Only the lead form carries a message field; ignore any other form added later.
    if (!("message" in data)) return;

    const token = Netlify.env.get("NOTION_TOKEN");
    const dataSourceId = Netlify.env.get("NOTION_LEADS_DATA_SOURCE_ID");
    if (!token || !dataSourceId) {
      console.error("Lead not copied to Notion: NOTION_TOKEN or NOTION_LEADS_DATA_SOURCE_ID is missing.");
      return;
    }

    const response = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "Notion-Version": "2025-09-03",
      },
      body: JSON.stringify({
        parent: { type: "data_source_id", data_source_id: dataSourceId },
        properties: leadProperties(data),
      }),
    });
    if (!response.ok) {
      const problem = await response.json().catch(() => ({}));
      throw new Error(`Notion refused the lead: ${response.status} ${problem.code ?? ""}`);
    }
  },
};
