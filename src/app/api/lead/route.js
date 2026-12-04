// Handles the short "automation idea" form (used by the previous home hero).
import { sendFormEmails } from "../../../lib/mail/send";
import { tooManyRequests, line, block, validEmail, greetingName, fail } from "../../../lib/formGuard";
import { nextSteps } from "../../../data/startProject";

export async function POST(req) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Something went wrong. Please try again.");
  if (body.hp_check) return Response.json({ success: true });

  const name = line(body.name, 100);
  const email = line(body.email, 200);
  const industry = line(body.industry);
  const idea = block(body.idea, 2000);

  if (!name || !validEmail(email)) return fail("Invalid name or email.");
  if (tooManyRequests(req)) return fail("Too many messages in a short time. Please try again in a few minutes.", 429);

  try {
    await sendFormEmails({
      sender: { name, email },
      internal: {
        kind: "New automation lead",
        name,
        email,
        fields: [
          ["Industry", industry || "Not specified"],
          ["Idea type", body.ideaType === "own" ? "Their own" : "Suggested"],
        ],
        messageLabel: "Idea",
        message: idea || "Not specified",
      },
      reply: {
        greeting: greetingName(name),
        subject: "Thanks for contacting Sitechs: we have your automation idea",
        received: "your automation idea",
        steps: nextSteps,
        link: { href: "/case-studies", label: "See our work" },
      },
    });
    return Response.json({ success: true });
  } catch (error) {
    console.error("Lead email failed:", error.message);
    return fail("Could not send your request. Please try again.", 500);
  }
}
