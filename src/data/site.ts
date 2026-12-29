import { visibleReviews } from "./reviews";

// Where the site lives. Set NEXT_PUBLIC_SITE_URL to build it for another address
const liveUrl = "https://treasureodetokun.xyz";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === "production" ? liveUrl : "http://localhost:3000");

export const site = {
  name: "Treasure Odetokun",
  title: "Treasure Odetokun, Product Engineer",
  description:
    "Treasure Odetokun is a product engineer who designs, builds and ships web platforms, developer tools and mobile apps.",
  email: "odetokuntreasure6@gmail.com",
  timeZone: "Africa/Lagos",
  githubUsername: "oluwatobicode",
  resumeUrl:
    "https://docs.google.com/document/d/1_qvaISGwa7_oiDsv6vY_OVPtAwqpn5IJmYn2EVyUlME/edit?usp=sharing",
};

export const socials = [
  { name: "GitHub", icon: "github", href: "https://github.com/oluwatobicode" },
  {
    name: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/in/treasure-odetokun-107a21231/",
  },
  { name: "X", icon: "x", href: "https://x.com/Oluwatobicodes" },
  { name: "Email", icon: "mail", href: `mailto:${site.email}` },
] as const;

const reviewsLink = { name: "Reviews", icon: "reviews", href: "/reviews" } as const;

export const navLinks = [
  { name: "Home", icon: "home", href: "/" },
  { name: "Work", icon: "work", href: "/work" },
  { name: "Tools", icon: "tools", href: "/tools" },
  { name: "Résumé", icon: "resume", href: "/resume" },
  // Leaves the menu when the Reviews page is hidden
  ...(visibleReviews.length > 0 ? [reviewsLink] : []),
] as const;
