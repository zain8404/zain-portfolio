import type { MetadataRoute } from "next";
import { site, seo } from "@/data/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} Portfolio`,
    short_name: "Zain.dev",
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fff7f1",
    theme_color: "#e8553a",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
