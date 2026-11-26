import "server-only";
import {
  siAngular,
  siBootstrap,
  siCss,
  siDocker,
  siEjs,
  siEslint,
  siExpress,
  siFigma,
  siFramer,
  siGit,
  siGithub,
  siGithubactions,
  siGooglechrome,
  siGsap,
  siHtml5,
  siJavascript,
  siJquery,
  siMdx,
  siMongodb,
  siNetlify,
  siNextdotjs,
  siNodedotjs,
  siNpm,
  siPostman,
  siPrettier,
  siPython,
  siReact,
  siReacthookform,
  siRedux,
  siResend,
  siSass,
  siShadcnui,
  siSqlite,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siZod,
} from "simple-icons";
import { brandPaths } from "./brand-icons";

export interface IconDef {
  title: string;
  path: string;
  hex: string;
}

/** Hand-drawn glyphs for tools that simple-icons does not ship. */
const custom = {
  linkedin: { title: "LinkedIn", hex: "0A66C2", path: brandPaths.linkedin },
  vscode: {
    title: "VS Code",
    hex: "2F80ED",
    path: "M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 5v11h16V8H4zm3.3 2.3 1.4-1.4 4.1 4.1-4.1 4.1-1.4-1.4 2.7-2.7-2.7-2.7zM13 16h4v2h-4v-2z",
  },
  rest: {
    title: "REST APIs",
    hex: "10B981",
    path: "M7.4 7 2.4 12l5 5 1.4-1.4L5.2 12l3.6-3.6L7.4 7zm9.2 0-1.4 1.4 3.6 3.6-3.6 3.6 1.4 1.4 5-5-5-5zM13.6 4l-5.2 16h2L15.6 4h-2z",
  },
  playwright: {
    title: "Playwright",
    hex: "2EAD33",
    path: "M12 2 3 6v6c0 5 3.8 9.4 9 10 5.2-.6 9-5 9-10V6l-9-4zm-1.2 14.2-3.5-3.5 1.4-1.4 2.1 2.1 4.6-4.6 1.4 1.4-6 6z",
  },
} satisfies Record<string, IconDef>;

const fromSi = (i: { title: string; path: string; hex: string }): IconDef => ({
  title: i.title,
  path: i.path,
  hex: i.hex,
});

export const techIcons = {
  react: fromSi(siReact),
  nextjs: fromSi(siNextdotjs),
  angular: fromSi(siAngular),
  typescript: fromSi(siTypescript),
  javascript: fromSi(siJavascript),
  html: fromSi(siHtml5),
  css: fromSi(siCss),
  sass: fromSi(siSass),
  ejs: fromSi(siEjs),
  python: fromSi(siPython),
  jquery: fromSi(siJquery),
  redux: fromSi(siRedux),
  bootstrap: fromSi(siBootstrap),
  nodejs: fromSi(siNodedotjs),
  express: fromSi(siExpress),
  mongodb: fromSi(siMongodb),
  sqlite: fromSi(siSqlite),
  github: fromSi(siGithub),
  git: fromSi(siGit),
  postman: fromSi(siPostman),
  figma: fromSi(siFigma),
  chrome: { ...fromSi(siGooglechrome), title: "Chrome DevTools" },
  npm: fromSi(siNpm),
  netlify: fromSi(siNetlify),
  tailwind: fromSi(siTailwindcss),
  three: fromSi(siThreedotjs),
  vercel: fromSi(siVercel),
  docker: fromSi(siDocker),
  gsap: fromSi(siGsap),
  motion: { ...fromSi(siFramer), title: "Motion" },
  mdx: fromSi(siMdx),
  eslint: fromSi(siEslint),
  prettier: fromSi(siPrettier),
  zod: fromSi(siZod),
  reacthookform: fromSi(siReacthookform),
  resend: fromSi(siResend),
  githubactions: fromSi(siGithubactions),
  shadcn: fromSi(siShadcnui),
  ...custom,
} satisfies Record<string, IconDef>;

export type TechIconKey = keyof typeof techIcons;

/** Brand colours that would disappear on a dark background fall back to currentColor. */
export function iconColor(hex: string): string {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.22 ? "currentColor" : `#${hex}`;
}
