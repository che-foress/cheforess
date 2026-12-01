"use client";

import type { ComponentType, SVGProps } from "react";
import { Cpu } from "lucide-react";
import {
  AngularLogo,
  AwsLogo,
  Css3Logo,
  ExpressJsLogo,
  FigmaLogo,
  FirebaseLogo,
  FlutterLogo,
  GitHubLogo,
  Html5Logo,
  JavaScriptLogo,
  MongoDbLogo,
  MySqlLogo,
  NestJsLogo,
  NextJsLogo,
  NodeJsLogo,
  PythonLogo,
  ReactLogo,
  ReactNativeLogo,
  SqliteLogo,
  SupabaseLogo,
  TailwindLogo,
  TypeScriptLogo,
  VueJsLogo,
} from "@/components/tech-logos";
import { cn } from "@/lib/utils";

function PostgresLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <circle cx="32" cy="32" r="26" fill="#336791" />
      <path
        d="M21 25c0-6 5-10 11-10s11 4 11 10c0 5.2-2.6 8.6-6.2 10.1v9.4c0 2.5-2.1 4.5-4.8 4.5s-4.8-2-4.8-4.5v-9.4C23.6 33.6 21 30.2 21 25Z"
        fill="#FFFFFF"
      />
      <circle cx="27.5" cy="24" r="2.2" fill="#336791" />
      <circle cx="36.5" cy="24" r="2.2" fill="#336791" />
      <path
        d="M28.5 31.5c2 1.4 5 1.4 7 0"
        stroke="#336791"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DjangoLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <rect x="6" y="6" width="52" height="52" rx="12" fill="#092E20" />
      <path
        d="M28.5 16h5.8v26.8c-3 .6-5.2.8-7.6.8-7.1 0-10.8-3.2-10.8-9.3 0-5.9 3.9-9.7 10-9.7 1 0 1.7.1 2.6.3V16Zm0 13.7c-.7-.2-1.3-.3-2.1-.3-3.1 0-4.9 1.9-4.9 5.2 0 3.2 1.7 5 4.8 5 .7 0 1.3 0 2.2-.2v-9.7ZM44.7 25.1v13.4c0 4.6-.3 6.8-1.3 8.7-1 1.9-2.2 3.1-4.8 4.4l-5.4-2.5c2.6-1.2 3.8-2.3 4.6-4 .8-1.6 1.1-3.5 1.1-8.5V25.1h5.8Zm-5.8-9.1h5.8v6h-5.8v-6Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function GitLabLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <path d="M32 54 11 32l4-18 7 14h20l7-14 4 18-21 22Z" fill="#E24329" />
      <path d="M32 54 22 28H11l21 26Z" fill="#FC6D26" />
      <path d="M32 54 42 28h11L32 54Z" fill="#FCA326" />
    </svg>
  );
}

export interface BuiltinLogoOption {
  key: string;
  label: string;
  glowColor: string;
  Component: ComponentType<SVGProps<SVGSVGElement>>;
  className?: string;
}

export const BUILTIN_LOGOS: BuiltinLogoOption[] = [
  { key: "javascript", label: "JavaScript", glowColor: "rgba(247, 223, 30, 0.42)", Component: JavaScriptLogo },
  { key: "typescript", label: "TypeScript", glowColor: "rgba(49, 120, 198, 0.36)", Component: TypeScriptLogo },
  { key: "react", label: "React", glowColor: "rgba(20, 158, 202, 0.36)", Component: ReactLogo },
  { key: "nextjs", label: "Next.js", glowColor: "rgba(24, 24, 27, 0.24)", Component: NextJsLogo },
  { key: "vuejs", label: "Vue.js", glowColor: "rgba(65, 184, 131, 0.38)", Component: VueJsLogo },
  { key: "tailwindcss", label: "Tailwind CSS", glowColor: "rgba(56, 189, 248, 0.4)", Component: TailwindLogo, className: "w-11 h-7" },
  { key: "html5", label: "HTML5", glowColor: "rgba(227, 79, 38, 0.35)", Component: Html5Logo },
  { key: "css3", label: "CSS3", glowColor: "rgba(21, 114, 182, 0.35)", Component: Css3Logo },
  { key: "angular", label: "Angular", glowColor: "rgba(221, 0, 49, 0.35)", Component: AngularLogo },
  { key: "flutter", label: "Flutter", glowColor: "rgba(84, 197, 248, 0.42)", Component: FlutterLogo },
  { key: "react-native", label: "React Native", glowColor: "rgba(97, 218, 251, 0.36)", Component: ReactNativeLogo },
  { key: "nodejs", label: "Node.js", glowColor: "rgba(95, 160, 78, 0.38)", Component: NodeJsLogo, className: "w-14 h-9" },
  { key: "expressjs", label: "Express.js", glowColor: "rgba(24, 24, 27, 0.22)", Component: ExpressJsLogo },
  { key: "nestjs", label: "NestJS", glowColor: "rgba(224, 35, 78, 0.34)", Component: NestJsLogo },
  { key: "python", label: "Python", glowColor: "rgba(56, 126, 184, 0.36)", Component: PythonLogo },
  { key: "django", label: "Django", glowColor: "rgba(9, 46, 32, 0.32)", Component: DjangoLogo },
  { key: "postgresql", label: "PostgreSQL", glowColor: "rgba(51, 103, 145, 0.36)", Component: PostgresLogo },
  { key: "mysql", label: "MySQL", glowColor: "rgba(0, 117, 143, 0.34)", Component: MySqlLogo },
  { key: "mongodb", label: "MongoDB", glowColor: "rgba(71, 162, 72, 0.36)", Component: MongoDbLogo },
  { key: "sqlite", label: "SQLite", glowColor: "rgba(15, 128, 204, 0.34)", Component: SqliteLogo },
  { key: "supabase", label: "Supabase", glowColor: "rgba(62, 207, 142, 0.4)", Component: SupabaseLogo },
  { key: "firebase", label: "Firebase", glowColor: "rgba(255, 196, 0, 0.42)", Component: FirebaseLogo },
  { key: "github", label: "GitHub", glowColor: "rgba(24, 23, 23, 0.26)", Component: GitHubLogo },
  { key: "gitlab", label: "GitLab", glowColor: "rgba(226, 67, 41, 0.34)", Component: GitLabLogo },
  { key: "figma", label: "Figma", glowColor: "rgba(162, 89, 255, 0.34)", Component: FigmaLogo },
  { key: "aws", label: "AWS", glowColor: "rgba(255, 153, 0, 0.36)", Component: AwsLogo, className: "w-12 h-8" },
];

const LOGO_MAP = new Map(BUILTIN_LOGOS.map((entry) => [entry.key, entry]));

export function getBuiltinLogoMeta(key?: string) {
  return key ? LOGO_MAP.get(key) : undefined;
}

export function TechLogoDisplay({
  name,
  logoType,
  logoKey,
  logoUrl,
  className,
}: {
  name: string;
  logoType: "builtin" | "uploaded";
  logoKey?: string;
  logoUrl?: string;
  className?: string;
}) {
  if (logoType === "uploaded" && logoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logoUrl}
        alt={`${name} logo`}
        className={cn("w-10 h-10 sm:w-11 sm:h-11 object-contain", className)}
      />
    );
  }

  const meta = getBuiltinLogoMeta(logoKey);
  if (meta) {
    const Icon = meta.Component;
    return (
      <Icon
        className={cn(
          "w-10 h-10 sm:w-11 sm:h-11 object-contain",
          meta.className,
          className
        )}
      />
    );
  }

  return <Cpu className={cn("w-9 h-9 text-zinc-700", className)} />;
}
