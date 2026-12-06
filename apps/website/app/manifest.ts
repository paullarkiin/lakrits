import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lakrits",
    short_name: "Lakrits",
    description: "React UI Component Library",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f8f8",
    theme_color: "#202124",
  };
}
