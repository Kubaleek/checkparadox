import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Paradox",
    short_name: "Paradox",
    description:
      "Practice checking information, recognizing AI manipulation, and avoiding online scams.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F4EE",
    theme_color: "#1C1E1D",
    icons: [
      {
        src: "/brand/logo-128.png",
        sizes: "128x128",
        type: "image/png",
      },
      {
        src: "/brand/logo-256.png",
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}
