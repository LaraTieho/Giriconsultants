import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { COMPANY } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Uses the cropped gradient lock-up (see /docs/brand-guide.md logo usage
// table: "Primary lock-up, light backgrounds, hero sections") composed onto
// a proper 1200x630 OG canvas, rather than serving the raw source PNG
// (which sits on a much wider A4-shaped artboard) directly as the OG image.
export default async function OpengraphImage() {
  const logoPath = join(process.cwd(), "public/logo/giri-group-logo-full-gradient-cropped.png");
  const logoBase64 = readFileSync(logoPath).toString("base64");
  const logoSrc = `data:image/png;base64,${logoBase64}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FFFFFF",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={620} height={399} alt="" />
        <div
          style={{
            marginTop: 28,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#58595B",
          }}
        >
          {COMPANY.strapline}
        </div>
      </div>
    ),
    size,
  );
}
