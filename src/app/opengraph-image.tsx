import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const first = site.hero.miniSites[0];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 30,
          padding: "0 90px",
          backgroundColor: "#0a0e10",
          backgroundImage: "radial-gradient(120% 80% at 50% 0%, #0f2a22 0%, #0a0e10 60%)",
          color: "#e8edef",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700, color: "#8a9ba3" }}>
          <span style={{ color: "#00e39b", marginRight: 14 }}>▶</span>
          {site.brand.name}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            maxWidth: 1000,
            fontSize: 86,
            fontWeight: 800,
            letterSpacing: -3,
            lineHeight: 1,
          }}
        >
          {site.hero.titleLead}&nbsp;<span style={{ color: "#00e39b" }}>{first.word}</span>
        </div>
        <div style={{ display: "flex", maxWidth: 900, fontSize: 30, lineHeight: 1.4, color: "#8a9ba3" }}>
          {site.hero.subtitle}
        </div>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            background: "#00e39b",
            color: "#0a0e10",
            fontSize: 28,
            fontWeight: 700,
            padding: "16px 30px",
            borderRadius: 999,
          }}
        >
          {site.navCta.label} →
        </div>
      </div>
    ),
    { ...size },
  );
}
