import nodemailer from "nodemailer";
import { business } from "@/content/business";

/**
 * EMAIL ADAPTER
 * ------------------------------------------------------------------
 * Configured entirely through environment variables (see .env.example).
 * If SMTP_HOST is not set, this adapter falls back to logging the
 * message to the server console — this keeps local development and
 * this sandbox functional without real credentials, but it is NOT a
 * production delivery path. Configure SMTP_* (or swap this file for
 * your transactional provider's SDK — Postmark, SendGrid, SES, Resend,
 * etc.) before launch.
 */

type MailInput = {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
};

function getTransport() {
  const host = process.env.SMTP_HOST;
  if (!host) return null;
  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      : undefined,
  });
}

export async function sendMail(input: MailInput): Promise<{ delivered: boolean; mode: "smtp" | "console" }> {
  const transport = getTransport();

  if (!transport) {
    // Dev / unconfigured fallback — never throws, never blocks a form submission.
    // eslint-disable-next-line no-console
    console.log("[email:console-fallback]", {
      to: input.to,
      subject: input.subject,
      text: input.text,
    });
    return { delivered: false, mode: "console" };
  }

  await transport.sendMail({
    from: process.env.SMTP_FROM || `Morocco Events <no-reply@${business.domain}>`,
    to: input.to,
    subject: input.subject,
    text: input.text,
    html: input.html,
    replyTo: input.replyTo,
  });
  return { delivered: true, mode: "smtp" };
}
