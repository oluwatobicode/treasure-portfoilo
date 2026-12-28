import { site } from "@/data/site";
import { createOgImage, ogContentType, ogSize } from "@/lib/og";

export const alt = `Work, ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return createOgImage({
    title: "Work",
    text: "Web platforms, developer tools and a mobile app that I designed, built and shipped.",
    handwritten: true,
  });
}
