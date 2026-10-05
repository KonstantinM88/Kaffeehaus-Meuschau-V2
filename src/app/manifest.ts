import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kaffeehaus Meuschau",
    short_name: "Kaffeehaus",
    description: "Präsentationsdemo der geplanten Seminar- und Eventlocation.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3eee3",
    theme_color: "#273327",
    lang: "de",
  };
}
