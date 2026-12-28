import { site } from "@/data/site";
import { createOgImage, ogContentType, ogSize } from "@/lib/og";

export const alt = `Résumé, ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return createOgImage({
    title: "Résumé",
    text: "The short version of my work, one click away.",
    handwritten: true,
  });
}
