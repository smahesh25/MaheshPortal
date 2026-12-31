import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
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
          justifyContent: "center",
          background: "linear-gradient(145deg, #0a0b0f 0%, #121722 55%, #0d1b26 100%)",
          padding: "88px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            color: "#38bdf8",
            fontSize: 26,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          <div style={{ width: 48, height: 3, background: "#38bdf8" }} />
          maheshsamudrala.com
        </div>

        <div
          style={{
            marginTop: 34,
            color: "#f2f4f8",
            fontSize: 86,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          {site.name}
        </div>

        <div style={{ marginTop: 26, color: "#9aa3b5", fontSize: 38, letterSpacing: "-0.01em" }}>
          {site.role}
        </div>

        <div style={{ marginTop: 48, display: "flex", gap: "14px" }}>
          {["Multi-Agent Systems", "LLM Platforms", "14+ Years"].map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                border: "1px solid #2f3440",
                borderRadius: 999,
                padding: "12px 26px",
                color: "#c9d0dd",
                fontSize: 25,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
