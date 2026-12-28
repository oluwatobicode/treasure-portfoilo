// Change the address here, or set NEXT_PUBLIC_SITE_URL, when the new domain is ready
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://oluwatobi-portfoilo.vercel.app";

export const site = {
  name: "Treasure Odetokun",
  title: "Treasure Odetokun, Full-Stack Engineer",
  description:
    "Full-stack engineer who loves solving problems. I design and build web platforms, developer tools and mobile apps.",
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

export const navLinks = [
  { name: "Home", icon: "home", href: "/" },
  { name: "Work", icon: "work", href: "/work" },
  { name: "Tools", icon: "tools", href: "/tools" },
  { name: "Résumé", icon: "resume", href: "/resume" },
] as const;
