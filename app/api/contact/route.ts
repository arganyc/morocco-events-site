import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rateLimit";
import { sendMail } from "@/lib/email";
import { saveSubmission } from "@/lib/store";
import { forwardToCrm } from "@/lib/crm";
import { business } from "@/content/business";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  const rateLimit = checkRateLimit(`contact:${ip}`);
  if (!rateLimit.allowed) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]?.toString() ?? "form";
      fieldErrors[key] = issue.message;
    }
    return NextResponse.json({ error: "Validation failed", fieldErrors }, { status: 400 });
  }

  // Honeypot tripped — pretend success so bots don't learn anything, but do nothing.
  if (parsed.data.companyWebsite) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, company, message } = parsed.data;

  await saveSubmission({ type: "contact", name, email, company, message });

  // See the equivalent comment in app/api/rfp/route.ts — notification
  // failures must never fail a request whose core submission already
  // succeeded and was saved above.
  const notifications = await Promise.allSettled([
    sendMail({
      to: business.email.general,
      subject: `New contact form message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "—"}\n\n${message}`,
      replyTo: email,
    }),
    sendMail({
      to: email,
      subject: "We received your message — Morocco Events",
      text: `Hi ${name},\n\nThanks for reaching out to Morocco Events. We typically respond within one to two business days.\n\n— Morocco Events`,
    }),
    forwardToCrm({ formType: "contact", name, email, company, message, submittedAt: new Date().toISOString() }),
  ]);

  notifications.forEach((result, i) => {
    if (result.status === "rejected") {
      const label = ["internal notification email", "sender acknowledgment email", "CRM webhook"][i];
      // eslint-disable-next-line no-console
      console.error(`[contact] ${label} failed`, result.reason);
    }
  });

  return NextResponse.json({ ok: true });
}
