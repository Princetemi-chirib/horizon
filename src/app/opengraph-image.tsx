import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — electrical, solar, CCTV and IT services in Abuja`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000",
          color: "#fff",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#9a9a9a" }}>
          FCT Abuja, Nigeria
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, letterSpacing: 8, textTransform: "uppercase", marginBottom: 16 }}>
            {site.name}
          </div>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, textTransform: "uppercase" }}>
            {site.tagline}
          </div>
        </div>
        <div style={{ fontSize: 24, color: "#9a9a9a", letterSpacing: 3, textTransform: "uppercase" }}>
          Electrical · Solar · CCTV · IT
        </div>
      </div>
    ),
    size,
  );
}
