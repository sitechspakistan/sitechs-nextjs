import { ImageResponse } from "next/og";

// The preview picture shown when a link is shared. Served at /opengraph-image.
export const alt = "Sitechs: AI automation and web development agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #0b0b0c 55%, #2b2556 100%)",
          color: "#f4f2ee",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, letterSpacing: 8 }}>SITECHS</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 80, lineHeight: 1.1, letterSpacing: -2 }}>
          <div style={{ display: "flex" }}>AI automation,</div>
          <div style={{ display: "flex", color: "#a39ce0" }}>websites &amp; software.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#c9c7d6" }}>
          <div style={{ display: "flex" }}>US · UK · Canada · Australia · Europe · UAE</div>
          <div style={{ display: "flex" }}>sitechs.co</div>
        </div>
      </div>
    ),
    size
  );
}
