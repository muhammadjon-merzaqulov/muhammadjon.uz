import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/portfolio";

export const alt =
  "Muhammadjon Merzaqulov — Middle Software Engineer · Data Analyst & AI/ML Specialist";
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#09090B",
          backgroundImage:
            "radial-gradient(circle at 18% 18%, rgba(99, 102, 241, 0.28), transparent 48%), radial-gradient(circle at 84% 80%, rgba(34, 211, 238, 0.22), transparent 50%)",
          padding: "64px 72px",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
        }}
      >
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
                width: "54px",
                height: "54px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #6366F1, #22D3EE)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "22px",
                color: "#FFFFFF",
              }}
            >
              MM
            </div>
            <div
              style={{
                fontSize: "24px",
                fontWeight: 700,
                color: "#E4E4E7",
              }}
            >
              muhammadjon.uz
            </div>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(16, 185, 129, 0.45)",
              backgroundColor: "rgba(16, 185, 129, 0.14)",
              color: "#34D399",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Tashkent, Uzbekistan · UTC+5
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            {PROFILE.fullName}
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 600,
              color: "#22D3EE",
            }}
          >
            Middle Software Engineer · Data Analyst & AI/ML Specialist
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#A1A1AA",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            Production Django & PostgreSQL Platforms · HEMIS–FaceID Biometric ETL · Star Schema Data Warehousing · Power BI · Applied ML & NLP
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "19px",
            color: "#D4D4D8",
          }}
        >
          <div>mail@muhammadjon.uz · @merzaqulov1</div>
          <div style={{ color: "#818CF8" }}>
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
