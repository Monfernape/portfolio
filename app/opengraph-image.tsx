import { ImageResponse } from "next/og";
import profileData from "../public/content/profileData.json";

export const alt = `${profileData.general.displayName} — ${profileData.general.byline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", background: "#202020", color: "#ededeb", padding: 90, width: "100%", height: "100%" }}>
      <div style={{ fontSize: 78, marginBottom: 32 }}>{profileData.greeting}</div>
      <div style={{ fontSize: 32, maxWidth: 900, lineHeight: 1.5 }}>{profileData.general.byline}</div>
    </div>,
    size,
  );
}
