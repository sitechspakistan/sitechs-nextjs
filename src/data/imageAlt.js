// Alt text for project images, kept in one place so a picture is described the
// same way wherever it appears. When adding an image, say what it shows, name
// the client and the kind of work, and keep it under about 125 characters.

const ALT = {
  creativeTriplet: "Creative Triplet animation video agency website screens, built by Sitechs",
  hiller: "Hiller Media Group creator marketing agency website homepage, redesigned by Sitechs",
  vezyon: "Vezyon HR and attendance dashboard showing total employees and job applicants",
  upfeeds: "Upfeeds Upwork job alert portal with keyword feeds for website development jobs",
};

const BY_SRC = {
  "/assets/images/case-study/4.jpg":
    "AI calling agent workflow that phones leads from Google Sheets, confirms bookings and sends emails",
  "/assets/images/case-studies/1.jpg": "AI email follow-up automation connecting Google Sheets to Gmail",
  "/assets/images/case-studies/2.jpg": ALT.hiller,
  "/assets/images/case-studies/3.jpg": ALT.vezyon,
  "/assets/images/case-studies/4.jpg": ALT.upfeeds,
  "/assets/images/case-studies/5.jpg": "WhatsApp CRM bot with an AI agent creating an invoice from a chat message",
  "/assets/images/case-studies/csspatch.webp":
    "Custom patch hats eCommerce website shown on a laptop, tablet and phone",
  "/assets/images/case-studies/ct.webp": ALT.creativeTriplet,
  "/assets/images/case-studies/eh.webp": "EventsHub Dubai logo design with a line drawing of the Dubai skyline",
  "/assets/images/case-studies/inizio-website.webp":
    "Inizio Solutions embroidery digitizing and vector art website on a desktop screen",
  "/assets/images/case-studies/yfi-logo.webp":
    "Your Friend Infertility logo design with a pink heart held by a gold hand",
  "/assets/images/case-studies/yfi-website.webp": "Your Friend Infertility fertility support community website pages",
  "/assets/images/work/creative-triplet.webp": ALT.creativeTriplet,
  "/assets/images/work/hiller-media-group.jpg": ALT.hiller,
  "/assets/images/work/vezuon-hr.jpg": ALT.vezyon,
  "/assets/images/work/upfeeds.jpg": ALT.upfeeds,
};

export const altFor = (src, fallback = "") => BY_SRC[src] ?? fallback;
