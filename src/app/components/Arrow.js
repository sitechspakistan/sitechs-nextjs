// The "↗" mark, drawn. As a text character, iPhones show it as a blue emoji.
// Takes its size and colour from the text around it.
export default function Arrow() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0.9em"
      height="0.9em"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "inline-block", flex: "none" }}
    >
      <path d="M2.5 9.5l7-7M3.5 2.5h6v6" />
    </svg>
  );
}
