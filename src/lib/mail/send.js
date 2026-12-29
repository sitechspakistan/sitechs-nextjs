// Server-only: sends each form submission to Sitechs and an auto-reply to the
// person who sent it. All settings come from .env.
import nodemailer from "nodemailer";
import { internalEmail, autoReplyEmail } from "./templates";

function config() {
  const env = process.env;
  const port = Number(env.SMTP_PORT) || 465;
  // lowercase host / user / pass are the names this site used before
  const host = env.SMTP_HOST || env.host;
  const user = env.SMTP_USER || env.user;
  const pass = env.SMTP_PASS || env.pass;

  if (!host || host === "smtp.example.com" || !user || !pass) {
    throw new Error("Email is not configured: set SMTP_HOST, SMTP_USER and SMTP_PASS in .env");
  }

  const secure = env.SMTP_SECURE ? env.SMTP_SECURE === "true" : port === 465;
  return {
    transport: {
      host,
      port,
      secure,
      requireTLS: !secure && port === 587,
      auth: { user, pass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    },
    from: env.MAIL_FROM || `"Sitechs" <${user}>`,
    to: env.MAIL_TO || "info@sitechs.co",
    autoReply: env.MAIL_AUTO_REPLY !== "false",
  };
}

/**
 * @param {object} submission
 * @param {object} submission.internal  what the team receives (see internalEmail)
 * @param {object} submission.reply     what the sender receives (see autoReplyEmail)
 * @param {{ name?: string, email: string }} submission.sender  already validated.
 *   `email` is empty when they left a phone number, so no auto-reply is sent.
 */
export async function sendFormEmails({ internal, reply, sender }) {
  const { transport, from, to, autoReply } = config();
  const mailer = nodemailer.createTransport(transport);

  // The team copy comes first: if it fails, the visitor is told to try again.
  await mailer.sendMail({
    from,
    to,
    ...(sender.email && { replyTo: { name: sender.name || "", address: sender.email } }),
    ...internalEmail(internal),
  });

  if (!autoReply || !sender.email) return;
  try {
    await mailer.sendMail({
      from,
      to: { name: "", address: sender.email },
      replyTo: to,
      headers: { "Auto-Submitted": "auto-replied", "X-Auto-Response-Suppress": "All" },
      ...autoReplyEmail(reply),
    });
  } catch (error) {
    // We already have the enquiry, so a failed auto-reply must not fail the form.
    console.error("Auto-reply email failed:", error.message);
  }
}
