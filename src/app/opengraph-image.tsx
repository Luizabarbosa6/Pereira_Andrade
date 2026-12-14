import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#0B2A55",
        color: "#FFFFFF",
      }}
    >
      <div style={{ display: "flex", color: "#CDB07F", fontSize: 34, letterSpacing: 6 }}>
        DIREITO PREVIDENCIÁRIO
      </div>
      <div
        style={{ display: "flex", fontSize: 76, fontWeight: 700, marginTop: 28, lineHeight: 1.1 }}
      >
        {siteConfig.name}
      </div>
      <div style={{ display: "flex", fontSize: 34, marginTop: 28, color: "#D6DCE8" }}>
        Recife e todo Pernambuco
      </div>
    </div>,
    size,
  );
}
