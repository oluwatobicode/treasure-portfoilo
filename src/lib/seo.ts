import type { Metadata } from "next";
import { site, SITE_URL, socials } from "@/data/site";

interface Page {
  path: string;
  title?: string;
  description?: string;
}

// Gives a page its title, description, address and share details
export function pageMeta({ path, title, description = site.description }: Page): Metadata {
  return {
    // Pages without a title keep the site's main one
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_NG", url: path },
  };
}

const profiles = socials.filter((social) => social.icon !== "mail").map((social) => social.href);

// Tells search engines who the site is about
export const personData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: SITE_URL,
  image: `${SITE_URL}/images/treasure.jpg`,
  jobTitle: "Full-Stack Engineer",
  description: site.description,
  sameAs: profiles,
};
