import type { DevLogCategory, DevLogsData } from "@/lib/dev-logs-types";

export const DEV_LOG_CATEGORIES: ("All" | DevLogCategory)[] = [
  "All",
  "Problem → Solution",
  "Technical Discoveries",
  "Build in Public",
  "Video Explanations",
  "Lessons & Reflections",
];

export const DEFAULT_DEV_LOGS_DATA: DevLogsData = {
  updatedAt: "2026-12-01T14:00:00.000Z",
  headline: "Every problem has a story. Every solution has a lesson.",
  subheadline:
    "My developer journal—documenting technical problems solved, discoveries made, work built in public, video walkthroughs, and real lessons from shipping software.",
  entries: [
    {
      id: "log-01",
      slug: "cache-components-dynamic-portfolio-store",
      number: "LOG 01",
      format: "article",
      category: "Problem → Solution",
      title: "Fixing Blocking Prerenders with Next.js 16 Cache Components",
      summary:
        "How reading dynamic JSON content during SSR broke static prerendering—and how isolating 'use cache' + cacheTag solved it cleanly.",
      date: "Dec 2026",
      durationOrReadTime: "4 min read",
      problem:
        "With cacheComponents enabled in Next.js 16, reading local JSON files directly inside a Server Component caused blocking-route prerender errors unless wrapped carefully.",
      solution:
        "Moved filesystem reads into an async helper tagged with 'use cache', cacheTag, and cacheLife('max'), then wired Server Actions with updateTag() for instant read-your-own-writes updates.",
      lesson:
        "Keep cache boundaries inside data-access helpers rather than UI pages so components stay simple and predictable.",
      snippet: {
        filename: "lib/expertise-store.ts",
        code: `export async function getExpertiseData() {
  "use cache";
  cacheTag("expertise");
  cacheLife("max");
  return readOrInitExpertiseFile();
}`,
      },
      tags: ["Next.js 16", "Cache Components", "Server Actions", "TypeScript"],
      featured: true,
      published: true,
      order: 1,
    },
    {
      id: "log-02",
      slug: "nestjs-dto-validation-postgresql-walkthrough",
      number: "LOG 02",
      format: "video",
      category: "Video Explanations",
      title: "Explaining Contract-First APIs: NestJS DTOs & PostgreSQL Constraints",
      summary:
        "A concise walkthrough showing how I keep REST payloads reliable across web and mobile clients using strict DTO validation and relational constraints.",
      date: "Nov 2026",
      durationOrReadTime: "08:45 video",
      problem:
        "Loose request payloads across shared web, React Native, and Flutter clients often create silent data bugs that only appear later in database queries.",
      solution:
        "Walked through validating payloads at the NestJS controller boundary with DTO pipes while backing uniqueness and integrity rules directly in PostgreSQL.",
      lesson:
        "When you explain an architecture pattern on video, every shortcut becomes obvious—teaching forces cleaner boundaries.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      tags: ["NestJS", "PostgreSQL", "REST APIs", "Video Walkthrough"],
      featured: true,
      published: true,
      order: 2,
    },
    {
      id: "log-03",
      slug: "building-dynamic-portfolio-cms-in-public",
      number: "LOG 03",
      format: "article",
      category: "Build in Public",
      title: "Build in Public: Turning a Static Portfolio into a Modular CMS",
      summary:
        "Why I moved away from hardcoded skill grids toward an admin-managed portfolio where sections, capabilities, and logs evolve alongside my work.",
      date: "Dec 2026",
      durationOrReadTime: "3 min read",
      problem:
        "Hardcoded portfolio pages fall out of date fast and tempt you into cramming every keyword onto one static screen.",
      solution:
        "Built dedicated Dashboard managers for Expertise and Dev Logs with publish/unpublish states, section reordering, and logo uploads.",
      lesson:
        "Treat your personal portfolio like a real product: good information hierarchy matters more than showing everything at once.",
      tags: ["Build in Public", "Next.js", "CMS Architecture"],
      featured: false,
      published: true,
      order: 3,
    },
    {
      id: "log-04",
      slug: "gsap-scrolltrigger-react-context-discovery",
      number: "LOG 04",
      format: "article",
      category: "Technical Discoveries",
      title: "Scoping GSAP ScrollTrigger Cleanly Inside React 19",
      summary:
        "Discovering how gsap.context() + quickTo() eliminate memory leaks and janky pointer tracking under React Strict Mode.",
      date: "Dec 2026",
      durationOrReadTime: "4 min read",
      problem:
        "Imperative ScrollTrigger instances can leave orphaned animations or broken transforms across Next.js route changes and Strict Mode double-mounts.",
      solution:
        "Wrapped component animations in gsap.context(..., ref) with ctx.revert() cleanup and used gsap.quickTo() for smooth magnetic hover physics.",
      lesson:
        "GSAP feels native inside modern React when every tween is scoped to a ref context and paired with prefers-reduced-motion checks.",
      tags: ["GSAP", "ScrollTrigger", "React 19", "Motion"],
      featured: false,
      published: true,
      order: 4,
    },
    {
      id: "log-05",
      slug: "honest-ai-boundaries-and-fallbacks",
      number: "LOG 05",
      format: "article",
      category: "Lessons & Reflections",
      title: "Integrating AI APIs Responsibly vs. Claiming AI Expertise",
      summary:
        "Reflections on drawing an honest line between integrating hosted LLM APIs with deterministic fallbacks and actually mastering ML systems.",
      date: "Oct 2026",
      durationOrReadTime: "3 min read",
      problem:
        "It is easy to call a hosted AI API and label yourself an AI engineer—which creates unrealistic expectations and brittle apps.",
      solution:
        "Scoped AI work transparently: server-side wrappers with strict timeouts, schema validation, and fallbacks, while openly studying RAG evaluation separately.",
      lesson:
        "Intellectual honesty earns more trust from engineering teams than inflated buzzwords—and makes you build safer fallback paths.",
      tags: ["AI Integration", "Python", "Reliability", "Engineering Ethics"],
      featured: false,
      published: true,
      order: 5,
    },
  ],
};
