import localFont from "next/font/local";

// The site's fonts, kept in the project so a build never depends on Google Fonts.
// All are under the SIL Open Font License. Bricolage and JetBrains Mono are
// variable fonts, so one file covers every weight listed.
export const bricolage = localFont({
  variable: "--font-bricolage",
  src: [
    { path: "./bricolage-grotesque.woff2", weight: "400", style: "normal" },
    { path: "./bricolage-grotesque.woff2", weight: "600", style: "normal" },
    { path: "./bricolage-grotesque.woff2", weight: "800", style: "normal" },
  ],
});

export const instrumentSerif = localFont({
  variable: "--font-instrument-serif",
  adjustFontFallback: "Times New Roman",
  src: [
    { path: "./instrument-serif.woff2", weight: "400", style: "normal" },
    { path: "./instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
});

export const jetbrainsMono = localFont({
  variable: "--font-jetbrains-mono",
  src: [
    { path: "./jetbrains-mono.woff2", weight: "400", style: "normal" },
    { path: "./jetbrains-mono.woff2", weight: "500", style: "normal" },
  ],
});
