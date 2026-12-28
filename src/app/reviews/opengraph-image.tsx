import { site } from "@/data/site";
import { createOgImage, ogContentType, ogSize } from "@/lib/og";

export const alt = `Reviews, ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return createOgImage({
    title: "Reviews",
    text: "What it's like to work with me, in my clients' words.",
    handwritten: true,
  });
}
