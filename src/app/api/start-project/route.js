// Handles the "Start a project" form and, with type "hire", the Hire Talent form
// (roles arrive in `services`, the hiring model in `budget`).
import { sendFormEmails } from "../../../lib/mail/send";
import { tooManyRequests, line, block, validEmail, greetingName, fail } from "../../../lib/formGuard";
import { serviceList, budgetList, nextSteps } from "../../../data/startProject";
import { roleOptions, hiringModels, startOptions, hireSteps } from "../../../data/hire";

export async function POST(req) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Something went wrong. Please try again.");

  // Hidden field that only bots fill in: pretend it worked and send nothing.
  if (body.hp_check) return Response.json({ success: true });

  const hiring = body.type === "hire";
  const options = hiring ? roleOptions : serviceList;
  const models = hiring ? hiringModels : budgetList;

  const services = Array.isArray(body.services) ? options.filter((option) => body.services.includes(option)) : [];
  const budget = models.includes(body.budget) ? body.budget : "";
  const start = startOptions.includes(body.start) ? body.start : "";
  const name = line(body.name, 100);
  const email = line(body.email, 200);
  const company = line(body.company);
  const website = line(body.website, 200);
  const brief = block(body.brief);

  if (!services.length) return fail(hiring ? "Pick at least one role." : "Pick at least one service first.");
  if (!name) return fail("We need a name to reply to.");
  if (!validEmail(email)) return fail("That email does not look right.");
  if (brief.length < 12) return fail(hiring ? "Tell us a little more about the work." : "Tell us a little more about the problem.");
  if (tooManyRequests(req)) return fail("Too many messages in a short time. Please try again in a few minutes.", 429);

  try {
    await sendFormEmails({
      sender: { name, email },
      internal: {
        kind: hiring ? "New hiring enquiry" : "New project brief",
        name,
        email,
        fields: [
          ["Company", company || "Not provided"],
          ...(hiring ? [] : [["Website", website || "Not provided"]]),
          [hiring ? "Roles" : "Services", services.join(", ")],
          [hiring ? "Hiring model" : "Budget", budget || "Not specified"],
          ...(hiring ? [["Start", start || "Not specified"]] : []),
        ],
        messageLabel: hiring ? "What they will work on" : "Brief",
        message: brief,
      },
      reply: {
        greeting: greetingName(name),
        subject: hiring
          ? "Thanks for contacting Sitechs: we have your hiring request"
          : "Thanks for contacting Sitechs: we have your project brief",
        received: hiring ? "your hiring request" : "your project brief",
        summary: services.join(", "),
        steps: (hiring ? hireSteps : nextSteps).slice(0, 3),
        link: hiring ? { href: "/hire", label: "See the roles" } : { href: "/case-studies", label: "See our work" },
      },
    });
    return Response.json({ success: true });
  } catch (error) {
    console.error("Form email failed:", error.message);
    return fail("Could not send your message. Please try again, or email info@sitechs.co.", 500);
  }
}
