import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kaffeehaus Meuschau",
    short_name: "Kaffeehaus",
    description: "Seminar- und Eventlocation in Merseburg-Meuschau ab Frühjahr 2027.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3eee3",
    theme_color: "#273327",
    lang: "de",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
