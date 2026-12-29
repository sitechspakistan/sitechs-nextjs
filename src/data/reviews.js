// Real client feedback, word for word. Never add a quote a client did not write.
export const rating = { score: "5.0", count: 45 };

const reviews = [
  {
    text: "Asif and his team were excellent! They helped us with a small POC using N8N and several AI Technologies connected together! They were very available and always friendly! We really enjoyed working with them and hope future opportunities arise to work together again.",
    project: "AI bot integration",
    year: "2025",
  },
  {
    text: "Thank you so much for your excellent work!! Your team had great communication and no detail was missed! :)",
    project: "WordPress website",
    year: "2025",
  },
  {
    text: "They are really good at what they do, pretty fast and on budget. Definitely will work with them again.",
    project: "Landing page fixes",
    year: "2023",
  },
];

// Puts the review that fits the page best in the large spot.
export const reviewsFor = (project) =>
  [...reviews].sort((a, b) => (b.project === project) - (a.project === project));
