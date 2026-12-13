import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// The card shown when a link to the site is shared (Messages, LINE,
// WhatsApp, X, LinkedIn…). Rendered once at build time.

export const alt = "PhacoTrack — Know your numbers. Improve your surgery.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

function dataUri(path: string, mime: string) {
  return `data:${mime};base64,${readFileSync(join(process.cwd(), path)).toString("base64")}`;
}

export default function Image() {
  const icon = dataUri("public/app-icon.png", "image/png");
  const screen = dataUri("assets/og-home.jpg", "image/jpeg");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #2A7BE0 0%, #1650B0 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 0 0 80px",
            width: 720,
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <img src={icon} width={84} height={84} style={{ borderRadius: 20 }} alt="" />
            <div style={{ fontSize: 44, fontWeight: 700, marginLeft: 22, letterSpacing: "-0.02em" }}>
              PhacoTrack
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              marginTop: 40,
            }}
          >
            <span>Know your numbers.</span>
            <span>Improve your surgery.</span>
          </div>
          <div style={{ fontSize: 28, marginTop: 28, opacity: 0.85, lineHeight: 1.35 }}>
            The cataract case logbook and outcomes tracker for iPhone.
          </div>
        </div>

        {/* Phone, cropped by the bottom edge */}
        <div style={{ display: "flex", position: "relative", width: 480 }}>
          <div
            style={{
              display: "flex",
              position: "absolute",
              top: 70,
              left: 40,
              width: 360,
              height: 760,
              padding: 12,
              borderRadius: 60,
              background: "#111113",
              boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
            }}
          >
            <img
              src={screen}
              width={336}
              height={730}
              style={{ borderRadius: 48, objectFit: "cover", objectPosition: "top" }}
              alt=""
            />
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
