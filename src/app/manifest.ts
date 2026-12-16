import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pixorama",
    short_name: "Pixorama",
    description: "We build AI-powered software that scales your business.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#5B2BE8",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
