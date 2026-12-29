// Handles the one-field form in the home page hero: an email or a phone number.
import { sendFormEmails } from "../../../lib/mail/send";
import { tooManyRequests, line, validEmail, validPhone, fail } from "../../../lib/formGuard";
import { nextSteps } from "../../../data/startProject";

export async function POST(req) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Something went wrong. Please try again.");

  // Hidden field that only bots fill in: pretend it worked and send nothing.
  if (body.hp_check) return Response.json({ success: true });

  const contact = line(body.contact, 200);
  const email = validEmail(contact) ? contact : "";
  const phone = !email && validPhone(contact) ? contact : "";

  if (!email && !phone) return fail("Please enter a full email address, or a phone number with its country code.");
  if (tooManyRequests(req)) return fail("Too many messages in a short time. Please try again in a few minutes.", 429);

  try {
    await sendFormEmails({
      sender: { email },
      internal: {
        kind: "New website lead",
        email,
        phone,
        fields: [["Form", "Home page hero"]],
        messageLabel: "What they asked for",
        message: "“Set this up for me”: they may already have a website and want the parts underneath it (code, hosting, email, SEO, maintenance or AI).",
      },
      reply: {
        greeting: "there",
        subject: "Thanks for contacting Sitechs: we have your request",
        received: "your request",
        steps: nextSteps,
        link: { href: "/case-studies", label: "See our work" },
      },
    });
    return Response.json({ success: true });
  } catch (error) {
    console.error("Lead email failed:", error.message);
    return fail("Could not send your request. Please try again, or email info@sitechs.co.", 500);
  }
}
