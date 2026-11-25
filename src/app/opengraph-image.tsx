import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/utils/seo";

export const alt =
  "PIXELS — Building With Precision. Delivering With Confidence.";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F4F4F2",
          color: "#1C1C1C",
          fontFamily: "sans-serif",
          border: "2px solid #1C1C1C",
          position: "relative",
        }}
      >
        {/* Top Header Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "28px 48px",
            borderBottom: "1px solid #1C1C1C",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                backgroundColor: "#E65132",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 900,
              }}
            >
              P
            </div>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 800,
                letterSpacing: "0.18em",
              }}
            >
              PIXELS // DIGITAL ENGINEERING STUDIO
            </span>
          </div>

          <span
            style={{
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              backgroundColor: "#1C1C1C",
              color: "#FFFFFF",
              padding: "8px 16px",
            }}
          >
            100/100 CORE WEB VITALS
          </span>
        </div>

        {/* Main Split Brutalist Body */}
        <div
          style={{
            display: "flex",
            flex: 1,
            width: "100%",
          }}
        >
          {/* Left 62% Canvas Column */}
          <div
            style={{
              width: "62%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "40px 48px",
              borderRight: "1px solid #1C1C1C",
            }}
          >
            <span
              style={{
                fontSize: "16px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                color: "#E65132",
                marginBottom: "16px",
              }}
            >
              BRUTALIST-GEOMETRIC ARCHITECTURE
            </span>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "54px",
                fontWeight: 900,
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
                color: "#1C1C1C",
              }}
            >
              <span>BUILDING WITH</span>
              <span>PRECISION.</span>
              <span>DELIVERING WITH</span>
              <span>CONFIDENCE.</span>
            </div>
          </div>

          {/* Right 38% Terracotta Block (Strictly #FFFFFF text) */}
          <div
            style={{
              width: "38%",
              backgroundColor: "#E65132",
              color: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "40px 36px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: "#FFFFFF",
                }}
              >
                VERIFIED TELEMETRY
              </span>
              <span
                style={{
                  fontSize: "44px",
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                250+ BUILDS
              </span>
              <span
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                16+ YEARS • 98% PRECISION
              </span>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                borderTop: "1px solid rgba(255,255,255,0.45)",
                paddingTop: "18px",
                fontSize: "15px",
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              <span>NEXT.JS APP ROUTER</span>
              <span>SPATIAL &amp; INDUSTRIAL UI</span>
              <span>ZERO-COMPROMISE SECURITY</span>
            </div>
          </div>
        </div>

        {/* Bottom Contact Metadata Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 48px",
            borderTop: "1px solid #1C1C1C",
            backgroundColor: "#1C1C1C",
            color: "#FFFFFF",
            fontSize: "15px",
            fontWeight: 600,
            letterSpacing: "0.1em",
          }}
        >
          <span>{SITE_CONFIG.email}</span>
          <span>
            {SITE_CONFIG.phones[0]} | {SITE_CONFIG.phones[1]}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
