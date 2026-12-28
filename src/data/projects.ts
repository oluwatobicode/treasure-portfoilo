import { tools as t, type Tool } from "./tools";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  role: string;
  // Shows a "Client project" badge on the card
  client?: boolean;
  image: string;
  imageAlt: string;
  // Leave out while a project is still in development
  link?: string;
  // GitHub links, for my own projects only
  code?: { name: string; href: string }[];
  problem: string;
  solution: string;
  howItWorks: string[];
  tools: Tool[];
}

// Shown in this order on the Work page
export const projects: Project[] = [
  {
    slug: "tendero",
    name: "Tendero",
    tagline: "Guided proposals and pitch decks for Nigerian businesses.",
    role: "Full-stack, client project",
    client: true,
    image: "/images/projects/tendero.webp",
    imageAlt: "Tendero home page",
    link: "https://tendero.ng",
    problem:
      "Many businesses don't have the time or experience to write a strong proposal or pitch deck. Without structure or examples, what they send is often incomplete or badly presented.",
    solution:
      "Tendero walks you through each section, explains what to write, and drafts with AI when you're stuck. It saves as you type, checks for gaps, then exports a clean PDF or PowerPoint.",
    howItWorks: [
      "I built all three parts: the customer app, the API and the admin console.",
      "AI only suggests. Your own words never change until you accept.",
      "Exports and emails run in the background, and plans are paid in Naira through Paystack.",
    ],
    tools: [
      t.react,
      t.typescript,
      t.vite,
      t.nest,
      t.postgres,
      t.prisma,
      t.redis,
      t.cloudflare,
      t.railway,
    ],
  },
  {
    slug: "atlinix",
    name: "Atlinix",
    tagline: "Three connected apps for running a logistics business.",
    role: "Frontend lead, client project",
    client: true,
    image: "/images/projects/atlinix.webp",
    imageAlt: "Atlinix home page",
    link: "https://www.atlinix.com",
    problem:
      "Delivery businesses run dispatch, riders, vehicles and customers across WhatsApp, spreadsheets and phone calls, with no single view of what is on the road.",
    solution:
      "A customer platform gives each company one workspace, an admin console lets the Atlinix team see every company, and an ambassador portal tracks referrals and commission.",
    howItWorks: [
      "Access for four roles, declared once per route so the menu and the guards always agree.",
      "Google sign-in, 2FA by QR code, onboarding and invites.",
      "Global search, loading states, and Sentry error reporting.",
    ],
    tools: [t.react, t.typescript, t.tailwind, t.reactQuery, t.vite],
  },
  {
    slug: "lamba",
    name: "Lamba",
    tagline: "A devotional app for growing in the Word, one day at a time.",
    role: "Mobile app and backend, solo build",
    image: "/images/projects/lamba.webp",
    imageAlt: "Lamb, the mascot of the Lamba app, reading a book",
    code: [
      { name: "App code", href: "https://github.com/oluwatobicode/devotional-mobile-app" },
      {
        name: "Backend code",
        href: "https://github.com/oluwatobicode/devotional-mobile-app-backend",
      },
    ],
    problem:
      "It's easy to start a Bible or prayer habit and hard to keep it going, especially alone.",
    solution:
      "Lamba gives you a few small tasks each day: read, pray or watch a sermon. Lamb, the mascot, keeps your streak, and you can do it with friends or family in small private Circles.",
    howItWorks: [
      "Works offline. Everything saves on the phone first, then syncs when you're back online.",
      "The full Bible is inside the app, with highlights, search and read aloud.",
      "Daily reminders, push notifications, and widgets for the iPhone home and lock screens.",
    ],
    tools: [t.reactNative, t.expo, t.typescript, t.nest, t.postgres, t.prisma, t.redis],
  },
  {
    slug: "warden",
    name: "Warden",
    tagline: "Turns any VPS into a deployment platform you own.",
    role: "Founder, built and shipped",
    image: "/images/projects/warden.webp",
    imageAlt: "Warden home page",
    link: "https://trywarden.xyz",
    code: [
      { name: "Code", href: "https://github.com/oluwatobicode/Warden-vps-managment-dashboard" },
    ],
    problem:
      "Deploying to your own VPS usually means writing SSH and Docker scripts by hand, or paying for a managed platform. The self-hosted options try to do everything, which makes them heavy and hard to trust with production servers.",
    solution:
      "You connect your own servers, and Warden handles each release in one flow: build, health-check, swap, and roll back if it fails. Logs, databases, backups and routing sit in one dashboard.",
    howItWorks: [
      "Zero-downtime deploys over direct SSH, with the last three builds kept for rollback.",
      "SSH keys, variables and webhooks encrypted per organization with AES-256-GCM.",
      "Postgres, MySQL and Redis as services, with encrypted backups to S3 or R2.",
    ],
    tools: [
      t.react,
      t.typescript,
      t.tailwind,
      t.vite,
      t.nest,
      t.node,
      t.postgres,
      t.prisma,
      t.socket,
      t.redis,
      t.docker,
    ],
  },
  {
    slug: "argus",
    name: "Argus",
    tagline: "Error tracking you can host yourself, with nine SDKs on npm.",
    role: "Founder, built and shipped",
    image: "/images/projects/argus.webp",
    imageAlt: "Argus home page",
    link: "https://www.arguserror.xyz",
    code: [{ name: "Code", href: "https://github.com/oluwatobicode/argus" }],
    problem:
      "Most error trackers rely on window.onerror, which misses the errors each framework catches internally. They also need source maps before a stack trace makes sense.",
    solution:
      "A self-hostable alternative to Sentry. Each SDK hooks the exact place its framework catches errors, and every event arrives with the code around the line that crashed.",
    howItWorks: [
      "Duplicate errors grouped into one issue by stack fingerprint.",
      "Five lines of code either side of the crash, with no source maps needed.",
      "Web vitals, latency tracking, and email and webhook alerts.",
    ],
    tools: [t.react, t.typescript, t.vite, t.node, t.express, t.postgres, t.prisma, t.redis],
  },
  {
    slug: "saint-valor",
    name: "Saint Valor",
    tagline: "A jewelry store that never oversells its stock.",
    role: "Full-stack, client project",
    client: true,
    image: "/images/projects/saint-valor.webp",
    imageAlt: "Saint Valor product page",
    link: "https://saintvalor.com",
    problem:
      "A luxury jewelry brand in Nigeria needed an online store that never oversells limited stock, takes local payments and charges the right delivery fee for each state.",
    solution:
      "A store that reserves stock as each customer pays through Paystack, prices delivery by state, and gives the team an admin for products, orders and inventory.",
    howItWorks: [
      "Stock reserved in one step with payment, so two people cannot buy the last piece.",
      "Google sign-in and email verification codes.",
      "Sentry monitoring, rate limits and an automated backend test suite.",
    ],
    tools: [t.typescript, t.express, t.node, t.mongo],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

// The last project loops back to the first
export const getNextProject = (slug: string) =>
  projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
