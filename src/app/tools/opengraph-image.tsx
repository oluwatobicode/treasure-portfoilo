import { site } from "@/data/site";
import { createOgImage, ogContentType, ogSize } from "@/lib/og";

export const alt = `Tools, ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return createOgImage({
    title: "Tools",
    text: "What I design and build with, on web and mobile.",
    handwritten: true,
  });
}
