import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title =
    searchParams.get("title")?.slice(0, 125) ||
    "Informing Africa. Advancing Health. Strengthening Advocacy.";
  const category = searchParams.get("category")?.slice(0, 42) || "AfriHealth Watch";
  const dateline = searchParams.get("dateline")?.slice(0, 40) || "afrihealthwatch.com.ng";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#011A99",
          padding: "56px 64px",
          borderTop: "14px solid #FCD403",
          borderBottom: "14px solid #FCD403",
          color: "#FFFFFF",
          fontFamily: "Georgia, serif"
        }}
      >
        {/* Top Eyebrow Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%"
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#FCD403",
              color: "#01126B",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "22px",
              fontWeight: 800,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              fontFamily: "sans-serif"
            }}
          >
            {category}
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#DCE6FA",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontFamily: "sans-serif"
            }}
          >
            {dateline}
          </div>
        </div>

        {/* Main Editorial Headline */}
        <div
          style={{
            display: "flex",
            fontSize: title.length > 85 ? "46px" : "54px",
            fontWeight: 700,
            lineHeight: 1.18,
            color: "#FFFFFF",
            maxWidth: "1060px"
          }}
        >
          {title}
        </div>

        {/* Footer Masthead */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(255,255,255,0.2)",
            paddingTop: "24px",
            fontFamily: "sans-serif"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                backgroundColor: "#FCD403",
                color: "#011A99",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "30px",
                fontWeight: 900
              }}
            >
              +
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "26px", fontWeight: 800, color: "#FFFFFF" }}>
                AfriHealth Watch
              </span>
              <span style={{ fontSize: "17px", color: "#FCD403" }}>
                Informing Africa · Advancing Health · Strengthening Advocacy
              </span>
            </div>
          </div>

          <div style={{ fontSize: "20px", color: "#DCE6FA" }}>
            afrihealthwatch.com.ng
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630
    }
  );
}
