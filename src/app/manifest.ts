import type { MetadataRoute } from "next";
import { profile } from "@/config/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${profile.headline}`,
    short_name: profile.shortName,
    start_url: "/",
    display: "standalone",
    background_color: "#ffb71b",
    theme_color: "#ffb71b",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
