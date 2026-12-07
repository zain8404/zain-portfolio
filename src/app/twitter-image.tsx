import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const dynamic = "force-static";
export const alt = `${site.name} – ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px", background: "#fff7f1", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 30, color: "#e8553a", fontWeight: 700, letterSpacing: 4 }}>PORTFOLIO</div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, color: "#1e1512", marginTop: 20, lineHeight: 1 }}>Zain Ul Aabideen</div>
        <div style={{ display: "flex", fontSize: 44, color: "#1d3478", marginTop: 28 }}>Full-Stack MERN Developer</div>
        <div style={{ display: "flex", fontSize: 30, color: "#6e5a52", marginTop: 24 }}>Web Apps · SaaS · Dashboards · AI Automation · Shopify · WordPress</div>
        <div style={{ display: "flex", marginTop: 50, width: 160, height: 10, borderRadius: 5, background: "#e8553a" }} />
      </div>
    ),
    size
  );
}
