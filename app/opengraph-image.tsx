import { ImageResponse } from "next/og";
import { getSite } from "@/lib/content";

export const alt = "Ved Chadderwala";
export const revalidate = 60;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const site = await getSite();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 96, background: "#faf7f0", color: "#1d1a17" }}>
        <div style={{ width: 96, height: 8, background: "#8c1d2c", marginBottom: 48 }} />
        <div style={{ fontSize: 80 }}>{site.name}</div>
        <div style={{ fontSize: 38, marginTop: 28, lineHeight: 1.4, color: "#575049" }}>{site.identity}</div>
      </div>
    ),
    size,
  );
}
