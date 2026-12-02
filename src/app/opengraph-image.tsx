import { ImageResponse } from "next/og";

export const alt = "David Aiyewumi, Full-Stack & Mobile Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Tile({ c, signal = false, s = 66 }: { c: string; signal?: boolean; s?: number }) {
  return (
    <div
      style={{
        width: s,
        height: s * 1.34,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: s * 0.1,
        background: signal ? "#2453FF" : "#F3F4F6",
        border: "1px solid rgba(13,14,16,0.1)",
        fontSize: s * 0.9,
        fontWeight: 800,
        color: signal ? "#FFFFFF" : "#0D0E10",
        position: "relative",
      }}
    >
      {c}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: (s * 1.34) / 2,
          height: 1,
          background: "rgba(13,14,16,0.18)",
        }}
      />
    </div>
  );
}

function Word({ text, signal, s }: { text: string; signal?: boolean; s?: number }) {
  return (
    <div style={{ display: "flex", gap: 5 }}>
      {Array.from(text).map((c, i) => (
        <Tile key={i} c={c} signal={signal} s={s} />
      ))}
    </div>
  );
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          padding: 64,
          fontFamily: "system-ui, sans-serif",
          color: "#0D0E10",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3, color: "#666B74" }}>
          <span style={{ color: "#0D0E10" }}>DAVID AIYEWUMI · ABUJA, NIGERIA</span>
          <span style={{ color: "#0E9F60" }}>● OPEN TO REMOTE ROLES</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", gap: 26 }}>
            <Word text="DAVID" />
          </div>
          <Word text="AIYEWUMI" />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Word text="I" signal s={34} />
          <Word text="BUILD" signal s={34} />
          <Word text="ANYTHING" signal s={34} />
        </div>
      </div>
    ),
    size,
  );
}
