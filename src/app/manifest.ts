import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${profile.title}`,
    short_name: profile.shortName,
    description: profile.shortSummary,
    start_url: "/",
    display: "standalone",
    background_color: "#06080f",
    theme_color: "#7a4dff",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
  };
}
