// onClick for same-page "#id" links: smooth-scrolls to the target. Without
// JavaScript the plain href still works.
export default function jumpToAnchor(e) {
  const target = document.querySelector(e.currentTarget.getAttribute("href"));
  if (!target) return;
  e.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}
