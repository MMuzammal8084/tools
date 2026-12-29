import { ImageResponse } from "next/og";
import { CATALOG_STATS } from "@/data/tools";
import { SITE_CONFIG } from "@/lib/seo/site-config";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #1d4ed8 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "28px",
            fontWeight: 700,
            color: "#93c5fd",
          }}
        >
          <span>{SITE_CONFIG.name}</span>
          <span style={{ opacity: 0.5 }}>•</span>
          <span>Free Browser Tools</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            {`${CATALOG_STATS.total} Free Online Image, PDF & Social Media Tools`}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              color: "#cbd5e1",
              maxWidth: "900px",
            }}
          >
            Privacy-first browser utilities. No signups, no watermarks, instant results.
          </div>
        </div>

        <div style={{ display: "flex", gap: "24px", fontSize: "22px", color: "#e2e8f0" }}>
          <span>32 Image &amp; Photo Tools</span>
          <span>•</span>
          <span>16 PDF &amp; Document Tools</span>
          <span>•</span>
          <span>19 Social &amp; Viral Tools</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
