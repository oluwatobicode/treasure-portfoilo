import { site } from "@/data/site";
import { createOgImage, ogContentType, ogSize } from "@/lib/og";

export const alt = site.title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return createOgImage({
    title: site.name,
    text: "Full-stack engineer. Web platforms, developer tools and mobile apps.",
    handwritten: true,
    photo: "treasure",
  });
}
