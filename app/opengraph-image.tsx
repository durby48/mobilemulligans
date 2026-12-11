import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

// Social share card (Facebook, iMessage, LinkedIn, X). Next.js wires this up as
// og:image + twitter:image automatically.
export const alt = `${siteConfig.name} — Mobile Golf Simulator Experiences`;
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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #1E3A2B 0%, #14271D 100%)",
          color: "#F3EFE6",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#A9844F",
          }}
        >
          Premium Mobile Golf Experiences
        </div>
        <div style={{ display: "flex", fontSize: 110, fontWeight: 800, marginTop: 24, letterSpacing: 4 }}>
          <span>FREE</span>
          <span style={{ color: "#A9844F" }}>RANGE</span>
        </div>
        <div style={{ display: "flex", fontSize: 44, marginTop: 16, color: "#A9844F" }}>
          We Bring the Golf Simulator to You
        </div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 48, opacity: 0.8 }}>
          Parties · Corporate Events · Weddings · Fundraisers · Kansas City
        </div>
      </div>
    ),
    size,
  );
}
