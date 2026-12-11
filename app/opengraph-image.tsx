import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { siteConfig } from "@/lib/site";

// Social share card (Facebook, iMessage, LinkedIn, X). Next.js wires this up as
// og:image + twitter:image automatically. Uses the official FreeRange logo.
export const alt = `${siteConfig.name} — Mobile Golf Simulator Experiences`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public/brand/freerange-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "60px 80px",
          background: "#F7F1EC",
          color: "#1E3A2B",
          fontFamily: "serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={560} height={419} alt="" />
        <div style={{ display: "flex", flexDirection: "column", width: 460 }}>
          <div style={{ display: "flex", fontSize: 54, fontWeight: 700, lineHeight: 1.1 }}>
            We Bring the Golf Simulator to You
          </div>
          <div style={{ display: "flex", width: 80, height: 4, background: "#A9844F", marginTop: 28 }} />
          <div style={{ display: "flex", fontSize: 28, marginTop: 28, color: "#A9844F" }}>
            Parties · Corporate · Weddings · Fundraisers
          </div>
          <div style={{ display: "flex", fontSize: 26, marginTop: 10, opacity: 0.75 }}>
            Kansas City Metro
          </div>
        </div>
      </div>
    ),
    size,
  );
}
