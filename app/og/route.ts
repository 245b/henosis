import React from "react";
import { ImageResponse } from "@vercel/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") ?? "Henosis";

  return new ImageResponse(
    React.createElement(
      "div",
      {
        style: {
          display: "flex",
          height: "100%",
          width: "100%",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0B0F1A 0%, #0F1525 50%, #1B2538 100%)",
          color: "#E6EAF2",
          fontFamily: "Segoe UI, sans-serif",
          padding: "80px",
        },
      },
      React.createElement(
        "div",
        { style: { display: "flex", alignItems: "center", gap: "16px" } },
        React.createElement(
          "div",
          {
            style: {
              width: "80px",
              height: "80px",
              borderRadius: "24px",
              background: "linear-gradient(135deg, #EC7A37, #F59E0B)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0B0F1A",
              fontSize: "40px",
              fontWeight: 700,
            },
          },
          "A"
        ),
        React.createElement(
          "div",
          { style: { display: "flex", flexDirection: "column" } },
          React.createElement(
            "span",
            {
              style: {
                fontSize: "20px",
                letterSpacing: "0.6em",
                textTransform: "uppercase",
                color: "#9BA3B4",
              },
            },
            "Henosis"
          ),
          React.createElement(
            "span",
            { style: { fontSize: "48px", fontWeight: 600 } },
            title
          )
        )
      )
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
