import { ImageResponse } from "next/og";

import { site } from "@/lib/site";

export const runtime = "edge";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #1d4ed8 0%, #22d3ee 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>{site.company}</div>
        <div style={{ fontSize: 36, marginTop: 24, maxWidth: 800 }}>
          Virtual Assistant & Automation Support for Realtors and Small Businesses.
        </div>
        <div style={{ fontSize: 28, marginTop: 48, opacity: 0.85 }}>{site.slogan}</div>
      </div>
    ),
    {
      ...size,
    }
  );
}
