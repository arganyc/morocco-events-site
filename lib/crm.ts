/**
 * CRM / WEBHOOK ADAPTER (optional)
 * ------------------------------------------------------------------
 * If CRM_WEBHOOK_URL is set, every RFP/contact submission is POSTed
 * there as JSON in addition to the email notification. This lets you
 * connect HubSpot, Airtable, Zoho, Salesforce, or a custom endpoint
 * (e.g. a Zapier/Make webhook) without hard-coding any single
 * provider's SDK or credentials into the codebase.
 */
export async function forwardToCrm(payload: Record<string, unknown>) {
  const url = process.env.CRM_WEBHOOK_URL;
  if (!url) return { forwarded: false };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CRM_WEBHOOK_SECRET
          ? { Authorization: `Bearer ${process.env.CRM_WEBHOOK_SECRET}` }
          : {}),
      },
      body: JSON.stringify(payload),
    });
    return { forwarded: res.ok };
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("[crm] webhook forward failed", err);
    return { forwarded: false };
  }
}
