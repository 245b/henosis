import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") ?? "Henosis";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, rgba(11,15,26,0.95) 0%, rgba(20,184,166,0.4) 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          color: "#E6EAF2",
          fontFamily: "Segoe UI",
        }}
      >
        <div style={{ fontSize: 24, opacity: 0.7 }}>Henosis · Agen</div>
        <div style={{ fontSize: 64, fontWeight: 600, lineHeight: 1.1 }}>{title}</div>
      </div>
    ),
    size,
  );
}
