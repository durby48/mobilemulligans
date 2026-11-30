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
          background: "linear-gradient(135deg, #1F3A3B 0%, #142627 100%)",
          color: "#F4E8D5",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#A78B63",
          }}
        >
          Premium Mobile Golf Experiences
        </div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 700, marginTop: 24 }}>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", fontSize: 44, marginTop: 16, color: "#A78B63" }}>
          We Bring the Golf Simulator to You
        </div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 48, opacity: 0.8 }}>
          Parties · Corporate Events · Weddings · Fundraisers — Kansas City
        </div>
      </div>
    ),
    size,
  );
}
