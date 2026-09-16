import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const runtime = "edge";
export const alt = site.title;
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
          alignItems: "flex-start",
          justifyContent: "center",
          backgroundColor: "#161513",
          color: "#f7f5f1",
          padding: "80px",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#a8613f",
            marginBottom: 28,
            display: "flex",
          }}
        >
          Revenue Operations &amp; Sales Strategy
        </div>
        <div style={{ fontSize: 104, lineHeight: 1.05, display: "flex" }}>
          Alvin Zeneli
        </div>
      </div>
    ),
    { ...size }
  );
}
