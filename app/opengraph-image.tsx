import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Build-time-generated 1200×630 social share image (PNG). The owner's logo carries its Hebrew
// as pixels, so the card needs no font fetch and works with `output: export` offline; the two
// lines under it stay Latin for the same reason.
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "בטון פלוס — ניסור בטון וקידוח יהלום";

// The same file the JSON-LD `image` points at (lib/seo.ts), read at build time, so the card and
// the schema can never show two different logos. Satori takes a data URL and explicit dimensions.
const LOGO_PNG = readFileSync(join(process.cwd(), "public", "brand", "betonplus-logo.png"));
const LOGO_SRC = `data:image/png;base64,${LOGO_PNG.toString("base64")}`;
const LOGO_W = 760;
const LOGO_H = Math.round((LOGO_W * 557) / 1200); // the file is 1200×557

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #1F2A37 0%, #28333F 100%)",
        color: "#fff",
        fontFamily: "sans-serif",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- satori renders a plain <img> only */}
      <img src={LOGO_SRC} width={LOGO_W} height={LOGO_H} alt="" />
      <div style={{ fontSize: 36, color: "rgba(255,255,255,0.92)", marginTop: 36 }}>
        Precision Concrete Cutting &amp; Diamond Drilling
      </div>
      <div style={{ fontSize: 30, color: "rgba(255,255,255,0.7)", marginTop: 18 }}>
        {`Gush Dan & Center · ${site.phoneDisplay}`}
      </div>
    </div>,
    size,
  );
}
