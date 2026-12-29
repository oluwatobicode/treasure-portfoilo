import {
  siAmazonwebservices,
  siClaude,
  siCloudflare,
  siDocker,
  siExpo,
  siExpress,
  siFigma,
  siFramer,
  siJavascript,
  siMongodb,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siRailway,
  siReact,
  siReactquery,
  siRedis,
  siRedux,
  siSocketdotio,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVite,
} from "simple-icons";

export interface Tool {
  name: string;
  path: string;
  // No colour means the logo follows the text colour
  color?: string;
}

const tool = (name: string, icon: { path: string; hex: string }, plain = false): Tool => ({
  name,
  path: icon.path,
  color: plain ? undefined : `#${icon.hex}`,
});

export const tools = {
  react: tool("React", siReact),
  next: tool("Next.js", siNextdotjs, true),
  typescript: tool("TypeScript", siTypescript),
  javascript: tool("JavaScript", siJavascript),
  tailwind: tool("Tailwind", siTailwindcss),
  framer: tool("Framer Motion", siFramer),
  reactNative: tool("React Native", siReact),
  expo: tool("Expo", siExpo, true),
  node: tool("Node.js", siNodedotjs),
  nest: tool("NestJS", siNestjs),
  express: tool("Express", siExpress, true),
  socket: tool("Socket.io", siSocketdotio, true),
  postgres: tool("PostgreSQL", siPostgresql),
  mongo: tool("MongoDB", siMongodb),
  prisma: tool("Prisma", siPrisma, true),
  supabase: tool("Supabase", siSupabase),
  redis: tool("Redis", siRedis),
  aws: tool("AWS", siAmazonwebservices, true),
  docker: tool("Docker", siDocker),
  cloudflare: tool("Cloudflare", siCloudflare),
  railway: tool("Railway", siRailway, true),
  vite: tool("Vite", siVite),
  reactQuery: tool("React Query", siReactquery),
  redux: tool("Redux", siRedux),
  figma: tool("Figma", siFigma),
  claude: tool("Claude", siClaude),
};

const t = tools;

export const toolGroups = [
  { name: "Design", tools: [t.figma, t.claude] },
  { name: "Interface", tools: [t.react, t.next, t.typescript, t.javascript, t.tailwind, t.framer] },
  { name: "Mobile", tools: [t.reactNative, t.expo] },
  { name: "Services", tools: [t.node, t.nest, t.express, t.socket] },
  { name: "Data", tools: [t.postgres, t.mongo, t.prisma, t.supabase, t.redis] },
  { name: "Cloud", tools: [t.aws, t.docker, t.cloudflare, t.railway] },
  { name: "Tooling", tools: [t.vite, t.reactQuery, t.redux] },
];
