import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/portfolio";

export const alt =
  "Muhammadjon Merzaqulov — Middle Software Engineer · Data Analyst & AI/ML Specialist";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function readDataUrl(relPath: string, mime: string): string | null {
  try {
    const abs = path.join(process.cwd(), relPath);
    if (!fs.existsSync(abs)) return null;
    const buf = fs.readFileSync(abs);
    return `data:${mime};base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export default function OpenGraphImage() {
  const logoSrc = readDataUrl("public/images/logo-dark.png", "image/png");
  const avatarSrc = readDataUrl("public/images/avatar.jpeg", "image/jpeg");

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0D12",
          backgroundImage:
            "radial-gradient(circle at 16% 18%, rgba(16, 185, 129, 0.24), transparent 48%), radial-gradient(circle at 86% 78%, rgba(59, 130, 246, 0.24), transparent 52%)",
          padding: "58px 68px",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Bar: Official Geometric Logo + Tashkent Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                backgroundColor: "#181F2C",
                border: "1px solid rgba(255,255,255,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt="Logo"
                  width={34}
                  height={34}
                  style={{ objectFit: "contain" }}
                />
              ) : (
                <span style={{ fontWeight: 800, fontSize: "22px" }}>MM</span>
              )}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "26px",
                fontWeight: 700,
                color: "#F8FAFC",
              }}
            >
              <span>muhammadjon</span>
              <span style={{ color: "#34D399" }}>.uz</span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(52, 211, 153, 0.38)",
              backgroundColor: "rgba(16, 185, 129, 0.14)",
              color: "#34D399",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            Tashkent, Uzbekistan · UTC+5
          </div>
        </div>

        {/* Center Split: Headline + Real Portrait */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "42px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              maxWidth: "800px",
            }}
          >
            <div
              style={{
                fontSize: "58px",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
              }}
            >
              {PROFILE.fullName}
            </div>
            <div
              style={{
                fontSize: "28px",
                fontWeight: 700,
                color: "#60A5FA",
              }}
            >
              Middle Software Engineer · Data Analyst & AI/ML Specialist
            </div>
            <div
              style={{
                fontSize: "21px",
                color: "#CBD5E1",
                lineHeight: 1.42,
              }}
            >
              Django & PostgreSQL Platforms · HEMIS–FaceID Biometric ETL · Star Schema DWH · Power BI · Applied ML & NLP
            </div>
          </div>

          {avatarSrc ? (
            <img
              src={avatarSrc}
              alt={PROFILE.fullName}
              width={186}
              height={186}
              style={{
                borderRadius: "28px",
                objectFit: "cover",
                border: "3px solid rgba(52, 211, 153, 0.55)",
              }}
            />
          ) : null}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "22px",
            fontSize: "19px",
            color: "#CBD5E1",
          }}
        >
          <div>mail@muhammadjon.uz · @merzaqulov1</div>
          <div style={{ color: "#34D399", fontWeight: 600 }}>
            github.com/muhammadjon-merzaqulov · demo.muhammadjon.uz
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
