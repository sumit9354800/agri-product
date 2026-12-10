import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";

export const alt = "Orbis Mercator: Indian Harvests, Delivered to the World";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Share preview for WhatsApp, LinkedIn, etc. Uses the brand logo from /public/images/brand.
export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/images/brand/logo-full-light.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(135deg, #0A1A33 0%, #174075 100%)", padding: 72, color: "#F7F4EE" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={433} height={123} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ width: 80, height: 4, background: "#E47134", marginBottom: 28 }} />
          <div style={{ fontSize: 68, lineHeight: 1.05, maxWidth: 950 }}>Indian Harvests, Delivered to the World.</div>
          <div style={{ fontSize: 28, marginTop: 24, color: "#D6DFEC" }}>Fresh produce · Spices · Rice · Export from India</div>
        </div>
      </div>
    ),
    size,
  );
}
