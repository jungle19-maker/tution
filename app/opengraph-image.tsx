import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "RISHI CLASSES Daman — Tuition Classes for Classes 1st to 10th with 7 Days Free Classes";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const iconBuffer = await readFile(join(process.cwd(), "app/icon.png"));
  const iconBase64 = `data:image/png;base64,${iconBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "56px 68px",
          background: "linear-gradient(135deg, #0b1c39 0%, #102449 58%, #163364 100%)",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "690px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "#ffd24d",
              color: "#102449",
              fontSize: 22,
              fontWeight: 800,
              marginBottom: "28px",
            }}
          >
            7 Days FREE Classes – Join Now!
          </div>
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              marginBottom: "18px",
            }}
          >
            RISHI CLASSES, Daman
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#ffd24d",
              fontWeight: 700,
              marginBottom: "20px",
            }}
          >
            Best Tuition &amp; Coaching Classes (1st–10th)
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#d4e0f0",
              lineHeight: 1.45,
            }}
          >
            English &amp; Hindi Medium · Maths &amp; Science Special · Weekly Tests ·
            Amaliya, Dabhel
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "310px",
            height: "310px",
            borderRadius: "999px",
            background: "#ffffff",
            padding: "24px",
            boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={iconBase64}
            alt="RISHI CLASSES emblem"
            width={260}
            height={260}
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
