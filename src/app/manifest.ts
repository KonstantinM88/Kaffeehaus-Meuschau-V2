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
  };
}
