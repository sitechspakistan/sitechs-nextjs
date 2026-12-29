// Email templates. Tables and inline styles, because mail apps ignore most CSS.
// Every value that came from a visitor goes through `esc`.

const SITE = "https://www.sitechs.co";
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

const esc = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const escLines = (value) => esc(value).replace(/\r?\n/g, "<br>");

const button = (href, label) =>
  `<a href="${esc(href)}" style="display:inline-block;padding:14px 26px;border-radius:999px;background:#4a3f8c;color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;">${esc(label)}</a>`;

const label = (text) =>
  `<div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#7a788a;">${esc(text)}</div>`;

function layout({ preview, heading, body, footer }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(heading)}</title>
</head>
<body style="margin:0;padding:0;background:#efebe4;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#efebe4;">
<tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;font-family:${FONT};color:#14131a;">
<tr><td style="background:#0b0b0c;padding:26px 32px;border-bottom:4px solid #a39ce0;">
<a href="${SITE}" style="color:#f4f2ee;font-size:20px;font-weight:800;letter-spacing:4px;text-decoration:none;">SITECHS</a>
</td></tr>
<tr><td style="padding:34px 32px 36px;">
<h1 style="margin:0 0 18px;font-size:24px;line-height:1.25;">${esc(heading)}</h1>
${body}
</td></tr>
<tr><td style="padding:22px 32px;background:#f7f5f1;font-size:12px;line-height:1.6;color:#7a788a;">
${footer}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

/**
 * The copy Sitechs receives.
 * `name` can be left out, and `phone` can take the place of `email`.
 * @param {{ kind: string, name?: string, email: string, phone?: string, fields: [string, string][],
 *           messageLabel: string, message: string }} data
 */
export function internalEmail({ kind, name, email, phone, fields, messageLabel, message }) {
  const rows = [["Name", name], ["Email", email], ["WhatsApp or phone", phone], ...fields].filter(([, value]) => value);
  const contact = email || phone;
  const who = name || contact;
  // WhatsApp links need the country code; without it, offer a normal call.
  const reply = email
    ? button(`mailto:${email}`, `Reply to ${who}`)
    : phone.startsWith("+")
      ? button(`https://wa.me/${phone.replace(/\D/g, "")}`, "Message on WhatsApp")
      : button(`tel:${phone.replace(/\D/g, "")}`, `Call ${phone}`);
  const received = new Date().toUTCString();

  const body = `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
${rows
  .map(
    ([key, value]) =>
      `<tr><td style="padding:11px 12px 11px 0;border-top:1px solid #e8e6ee;width:130px;vertical-align:top;">${label(key)}</td><td style="padding:11px 0;border-top:1px solid #e8e6ee;font-size:15px;font-weight:600;word-break:break-word;">${esc(value)}</td></tr>`
  )
  .join("")}
</table>
<div style="margin:22px 0 28px;padding:18px 20px;background:#f7f5f1;border-radius:12px;">
${label(messageLabel)}
<p style="margin:10px 0 0;font-size:15px;line-height:1.65;word-break:break-word;">${escLines(message)}</p>
</div>
${reply}`;

  return {
    subject: `${kind}: ${who}`,
    html: layout({
      preview: `${kind} from ${name ? `${name} (${contact})` : contact}.`,
      heading: kind,
      body,
      footer: `Sent from the form on sitechs.co on ${esc(received)}.${email ? ` Replying to this email goes to ${esc(email)}.` : ""}`,
    }),
    text: [
      kind,
      "",
      ...rows.map(([key, value]) => `${key}: ${value}`),
      "",
      `${messageLabel}:`,
      message,
      "",
      `Received: ${received}`,
    ].join("\n"),
  };
}

/**
 * The thank-you the visitor receives. It deliberately does not repeat their
 * free text: anyone can type someone else's address into a public form.
 * @param {{ greeting: string, subject: string, received: string,
 *           summary?: string, steps: { title: string, body: string }[],
 *           link: { href: string, label: string } }} data
 */
export function autoReplyEmail({ greeting, subject, received, summary, steps, link }) {
  const intro = `Thank you for your interest in Sitechs. We have received ${received} and will get back to you soon, within one working day.`;
  const extra = "If you would like to add anything in the meantime, just reply to this email.";
  const url = `${SITE}${link.href}`;

  const body = `
<p style="margin:0 0 14px;font-size:16px;line-height:1.65;">Hi ${esc(greeting)},</p>
<p style="margin:0 0 14px;font-size:16px;line-height:1.65;">${esc(intro)}</p>
${
  summary
    ? `<div style="margin:22px 0;padding:16px 20px;background:#f7f5f1;border-radius:12px;">${label("You asked about")}<div style="margin-top:6px;font-size:15px;font-weight:600;">${esc(summary)}</div></div>`
    : ""
}
<h2 style="margin:28px 0 6px;font-size:17px;">What happens next</h2>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${steps
  .map(
    (step, i) =>
      `<tr><td style="padding:12px 14px 0 0;width:28px;vertical-align:top;"><div style="width:28px;height:28px;line-height:28px;border-radius:50%;background:#a39ce0;text-align:center;font-size:13px;font-weight:700;">${i + 1}</div></td><td style="padding:14px 0 0;font-size:14px;line-height:1.6;"><strong>${esc(step.title)}</strong><br><span style="color:#55536a;">${esc(step.body)}</span></td></tr>`
  )
  .join("")}
</table>
<p style="margin:28px 0 22px;font-size:15px;line-height:1.65;">${esc(extra)}</p>
${button(url, link.label)}
<p style="margin:28px 0 0;font-size:15px;line-height:1.6;">Best regards,<br><strong>The Sitechs team</strong></p>`;

  return {
    subject,
    html: layout({
      preview: intro,
      heading: "Thanks, we’ve got it.",
      body,
      footer: `Sitechs · AI automation and development agency<br><a href="${SITE}" style="color:#4a3f8c;">sitechs.co</a><br><br>You received this because this address was entered into a form on our website. If that was not you, you can ignore this email.`,
    }),
    text: [
      `Hi ${greeting},`,
      "",
      intro,
      ...(summary ? ["", `You asked about: ${summary}`] : []),
      "",
      "What happens next:",
      ...steps.map((step, i) => `${i + 1}. ${step.title}: ${step.body}`),
      "",
      extra,
      `${link.label}: ${url}`,
      "",
      "Best regards,",
      "The Sitechs team",
      SITE,
      "",
      "You received this because this address was entered into a form on our website. If that was not you, you can ignore this email.",
    ].join("\n"),
  };
}
