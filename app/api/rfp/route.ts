import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { rfpSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rateLimit";
import { sendMail } from "@/lib/email";
import { saveSubmission } from "@/lib/store";
import { forwardToCrm } from "@/lib/crm";
import { business } from "@/content/business";

const ALLOWED_FILE_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
]);
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10MB

// Uploads are stored OUTSIDE /public so they are never publicly executable
// or directly linkable. Swap this for an S3/GCS bucket adapter in production
// — see README.md "File uploads" section.
const UPLOAD_DIR = path.join(process.cwd(), "data", "uploads");

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  const rateLimit = checkRateLimit(`rfp:${ip}`);
  if (!rateLimit.allowed) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  const contentType = req.headers.get("content-type") || "";
  if (!contentType.includes("multipart/form-data")) {
    return NextResponse.json({ error: "Expected multipart/form-data." }, { status: 400 });
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const rawJson = formData.get("data");
  if (typeof rawJson !== "string") {
    return NextResponse.json({ error: "Missing form payload." }, { status: 400 });
  }

  let candidate: unknown;
  try {
    candidate = JSON.parse(rawJson);
  } catch {
    return NextResponse.json({ error: "Malformed form payload." }, { status: 400 });
  }

  const parsed = rfpSchema.safeParse(candidate);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]?.toString() ?? "form";
      fieldErrors[key] = issue.message;
    }
    return NextResponse.json({ error: "Validation failed", fieldErrors }, { status: 400 });
  }

  // Honeypot tripped — pretend success, do nothing further.
  if (parsed.data.companyWebsite) {
    return NextResponse.json({ ok: true, reference: "n/a" });
  }

  const data = parsed.data;

  // ---- Optional file upload (RFP brief) ----
  let uploadedFileName: string | null = null;
  const file = formData.get("brief");
  if (file && file instanceof File && file.size > 0) {
    if (!ALLOWED_FILE_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload a PDF, Word, or Excel document." },
        { status: 400 }
      );
    }
    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json({ error: "File is too large. Maximum size is 10MB." }, { status: 400 });
    }

    try {
      await fs.mkdir(UPLOAD_DIR, { recursive: true });
      const safeExt = path.extname(file.name).slice(0, 10).replace(/[^a-zA-Z0-9.]/g, "");
      const storedName = `${crypto.randomUUID()}${safeExt}`;
      const buffer = Buffer.from(await file.arrayBuffer());
      await fs.writeFile(path.join(UPLOAD_DIR, storedName), buffer);
      uploadedFileName = storedName;
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("[rfp] file upload failed", err);
      return NextResponse.json({ error: "File upload failed. Please try again without the attachment." }, { status: 500 });
    }
  }

  const reference = crypto.randomUUID().slice(0, 8).toUpperCase();

  await saveSubmission({ type: "rfp", reference, ...data, uploadedFileName });

  const summaryLines = [
    `Reference: ${reference}`,
    `Contact: ${data.contactName} (${data.jobTitle || "no title given"}) — ${data.company}`,
    `Email: ${data.email} / Phone: ${data.phone || "—"}`,
    `Planner type: ${data.plannerType} / Event type: ${data.eventType}`,
    `Destinations: ${data.destinations.join(", ")}`,
    `Dates: ${data.preferredDates || "not specified"} (${data.dateFlexibility})`,
    `Attendees: ${data.attendeeCount}`,
    `Budget: ${data.budgetRange} ${data.budgetCurrency.toUpperCase()}`,
    `Decision timeline: ${data.decisionTimeline || "not specified"}`,
    uploadedFileName ? `Attachment stored: ${uploadedFileName}` : "No attachment",
  ];

  // Notification failures (SMTP misconfiguration, CRM webhook down, etc.) must
  // never fail the whole request — the RFP itself is already saved above, and
  // a broken notification pipe is our problem to fix, not a reason to tell a
  // genuine prospect their submission failed. Each call is isolated so one
  // failure doesn't block the others.
  const notifications = await Promise.allSettled([
    sendMail({
      to: business.email.proposals,
      subject: `New RFP [${reference}] — ${data.company}`,
      text: summaryLines.join("\n"),
      replyTo: data.email,
    }),
    sendMail({
      to: data.email,
      subject: `We received your Morocco Events RFP [${reference}]`,
      text: `Hi ${data.contactName},\n\nThanks for submitting an RFP to Morocco Events. Your reference number is ${reference}. A member of our team will follow up with a scoped proposal within 24–48 hours.\n\n— Morocco Events`,
    }),
    forwardToCrm({ formType: "rfp", reference, ...data, submittedAt: new Date().toISOString() }),
  ]);

  notifications.forEach((result, i) => {
    if (result.status === "rejected") {
      const label = ["internal notification email", "applicant acknowledgment email", "CRM webhook"][i];
      // eslint-disable-next-line no-console
      console.error(`[rfp] ${label} failed for reference ${reference}`, result.reason);
    }
  });

  return NextResponse.json({ ok: true, reference });
}
