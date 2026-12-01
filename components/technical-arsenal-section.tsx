"use client";

import { useState, type ComponentType, type SVGProps } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Layers, Sparkles, PlugZap, Workflow, Cpu } from "lucide-react";
import {
  ParticleTextReveal,
  ParticleWordReveal,
} from "@/components/motion/text-animations";
import {
  ExpressJsLogo,
  FirebaseLogo,
  FlutterLogo,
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

type TechCategory =
  | "All"
  | "Frontend"
  | "Mobile"
  | "Backend"
  | "Databases"
  | "AI & Automation";

interface TechItem {
  id: string;
  name: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  glowColor: string;
  iconClassName?: string;
}

interface TechGroup {
  number: string;
  category: Exclude<TechCategory, "All">;
  label: string;
  items: TechItem[];
}

const TECH_GROUPS: TechGroup[] = [
  {
    number: "01",
    category: "Frontend",
    label: "Frontend",
    items: [
      {
        id: "javascript",
        name: "JavaScript",
        Icon: JavaScriptLogo,
        glowColor: "rgba(247, 223, 30, 0.42)",
      },
      {
        id: "typescript",
        name: "TypeScript",
        Icon: TypeScriptLogo,
        glowColor: "rgba(49, 120, 198, 0.36)",
      },
      {
        id: "react",
        name: "React",
        Icon: ReactLogo,
        glowColor: "rgba(20, 158, 202, 0.36)",
      },
      {
        id: "nextjs",
        name: "Next.js",
        Icon: NextJsLogo,
        glowColor: "rgba(24, 24, 27, 0.24)",
      },
      {
        id: "vuejs",
        name: "Vue.js",
        Icon: VueJsLogo,
        glowColor: "rgba(65, 184, 131, 0.38)",
      },
      {
        id: "tailwindcss",
        name: "Tailwind CSS",
        Icon: TailwindLogo,
        glowColor: "rgba(56, 189, 248, 0.4)",
        iconClassName: "w-11 h-7",
      },
    ],
  },
  {
    number: "02",
    category: "Mobile",
    label: "Mobile",
    items: [
      {
        id: "flutter",
        name: "Flutter",
        Icon: FlutterLogo,
        glowColor: "rgba(84, 197, 248, 0.42)",
      },
      {
        id: "react-native",
        name: "React Native",
        Icon: ReactNativeLogo,
        glowColor: "rgba(97, 218, 251, 0.36)",
      },
    ],
  },
  {
    number: "03",
    category: "Backend",
    label: "Backend",
    items: [
      {
        id: "nodejs",
        name: "Node.js",
        Icon: NodeJsLogo,
        glowColor: "rgba(95, 160, 78, 0.38)",
        iconClassName: "w-14 h-9",
      },
      {
        id: "expressjs",
        name: "Express.js",
        Icon: ExpressJsLogo,
        glowColor: "rgba(24, 24, 27, 0.22)",
      },
      {
        id: "nestjs",
        name: "NestJS",
        Icon: NestJsLogo,
        glowColor: "rgba(224, 35, 78, 0.34)",
      },
      {
        id: "python-backend",
        name: "Python",
        Icon: PythonLogo,
        glowColor: "rgba(56, 126, 184, 0.36)",
      },
    ],
  },
  {
    number: "04",
    category: "Databases",
    label: "Databases & BaaS",
    items: [
      {
        id: "mysql",
        name: "MySQL",
        Icon: MySqlLogo,
        glowColor: "rgba(0, 117, 143, 0.34)",
      },
      {
        id: "mongodb",
        name: "MongoDB",
        Icon: MongoDbLogo,
        glowColor: "rgba(71, 162, 72, 0.36)",
      },
      {
        id: "sqlite",
        name: "SQLite",
        Icon: SqliteLogo,
        glowColor: "rgba(15, 128, 204, 0.34)",
      },
      {
        id: "supabase",
        name: "Supabase",
        Icon: SupabaseLogo,
        glowColor: "rgba(62, 207, 142, 0.4)",
      },
      {
        id: "firebase",
        name: "Firebase",
        Icon: FirebaseLogo,
        glowColor: "rgba(255, 196, 0, 0.42)",
      },
    ],
  },
  {
    number: "05",
    category: "AI & Automation",
    label: "AI & Automation",
    items: [
      {
        id: "python-ai",
        name: "Python",
        Icon: PythonLogo,
        glowColor: "rgba(56, 126, 184, 0.36)",
      },
      {
        id: "ai-integrations",
        name: "AI integrations",
        Icon: Sparkles,
        glowColor: "rgba(241, 32, 74, 0.34)",
        iconClassName: "w-9 h-9 text-[#f1204a]",
      },
      {
        id: "api-integrations",
        name: "API integrations",
        Icon: PlugZap,
        glowColor: "rgba(24, 24, 27, 0.24)",
        iconClassName: "w-9 h-9 text-zinc-800",
      },
      {
        id: "workflow-automation",
        name: "Workflow automation",
        Icon: Workflow,
        glowColor: "rgba(16, 185, 129, 0.34)",
        iconClassName: "w-9 h-9 text-emerald-600",
      },
      {
        id: "intelligent-systems",
        name: "Intelligent systems",
        Icon: Cpu,
        glowColor: "rgba(79, 70, 229, 0.34)",
        iconClassName: "w-9 h-9 text-indigo-600",
      },
    ],
  },
];

const CATEGORIES: TechCategory[] = [
  "All",
  "Frontend",
  "Mobile",
  "Backend",
  "Databases",
  "AI & Automation",
];

export function TechnicalArsenalSection() {
  const [activeCategory, setActiveCategory] = useState<TechCategory>("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const visibleGroups =
    activeCategory === "All"
      ? TECH_GROUPS
      : TECH_GROUPS.filter((group) => group.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative w-full max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 mt-6 sm:mt-10 md:mt-14 pb-28 sm:pb-36 scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">
        {/* =====================================================================
            LEFT COLUMN: Section Header & Narrative Copy
            ===================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-start text-left"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100/90 border border-zinc-200/80 text-zinc-900 text-xs font-semibold tracking-wider uppercase mb-5 shadow-2xs">
            <Layers className="w-3.5 h-3.5 text-[#f1204a]" />
            <span>Technical Arsenal</span>
          </div>

          {/* Main Heading with Particle Fade-In Appearance */}
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold tracking-tight text-zinc-950 leading-[1.14]">
            <ParticleTextReveal
              segments={[
                { text: "The tools " },
                { text: "behind the ideas.", className: "text-[#f1204a]" },
              ]}
              delay={0.05}
              charStagger={0.022}
            />
          </h2>

          {/* Copy with Particle Word Reveal */}
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-lg">
            <ParticleWordReveal
              text="“Every great solution starts with the right tools. Here’s the technology I use to design, build, connect and automate digital experiences.”"
              delay={0.28}
              wordStagger={0.022}
              highlightWords={["design", "build", "connect", "automate", "digital"]}
            />
          </p>

          {/* Interactive Category Filter Pills with Sliding Pill Indicator */}
          <div className="mt-7 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 cursor-pointer",
                    isSelected
                      ? "text-white"
                      : "bg-zinc-100/90 hover:bg-zinc-200/80 text-zinc-700"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="arsenal-category-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 28,
                      }}
                      className="absolute inset-0 rounded-full bg-zinc-950 shadow-xs -z-10"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* =====================================================================
            RIGHT COLUMN: Borderless Animated Tech Stack Groups
            ===================================================================== */}
        <div className="lg:col-span-7 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial="hidden"
              whileInView="visible"
              exit="exit"
              viewport={{ once: true, margin: "-40px" }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.08,
                  },
                },
                exit: {
                  opacity: 0,
                  y: -8,
                  transition: { duration: 0.18 },
                },
              }}
              className="flex flex-col gap-10 sm:gap-11"
            >
              {visibleGroups.map((group) => (
                <motion.div
                  key={group.category}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.45,
                        ease: [0.16, 1, 0.3, 1],
                        staggerChildren: 0.045,
                      },
                    },
                  }}
                  className="flex flex-col"
                >
                  <div className="flex items-center gap-2.5 mb-5">
                    <span className="font-mono text-[11px] font-semibold text-[#f1204a]">
                      {group.number}
                    </span>
                    <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-500">
                      {group.label}
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-7">
                    {group.items.map((item, itemIdx) => {
                      const { Icon } = item;
                      const isHovered = hoveredId === item.id;
                      const isDimmed = hoveredId !== null && !isHovered;
                      const floatDuration = 4.2 + ((itemIdx * 7) % 5) * 0.35;
                      const floatDelay = ((itemIdx * 3) % 6) * 0.25;

                      return (
                        <motion.div
                          key={item.id}
                          variants={{
                            hidden: {
                              opacity: 0,
                              y: 16,
                              scale: 0.88,
                              filter: "blur(6px)",
                            },
                            visible: {
                              opacity: 1,
                              y: 0,
                              scale: 1,
                              filter: "blur(0px)",
                              transition: {
                                type: "spring",
                                stiffness: 280,
                                damping: 22,
                              },
                            },
                          }}
                        >
                          <motion.button
                            type="button"
                            onMouseEnter={() => setHoveredId(item.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            onFocus={() => setHoveredId(item.id)}
                            onBlur={() => setHoveredId(null)}
                            animate={{
                              opacity: isDimmed ? 0.42 : 1,
                              scale: isDimmed ? 0.96 : 1,
                            }}
                            whileTap={{ scale: 0.92 }}
                            transition={{ duration: 0.2 }}
                            className="w-full group relative flex flex-col items-center text-center gap-2.5 select-none cursor-pointer focus-visible:outline-none"
                          >
                            {/* Floating Logo + Soft Brand Ambient Halo */}
                            <div className="relative h-12 w-14 flex items-center justify-center">
                              {/* Brand-tinted Ambient Glow on Hover */}
                              <motion.span
                                aria-hidden="true"
                                initial={false}
                                animate={{
                                  opacity: isHovered ? 0.9 : 0,
                                  scale: isHovered ? 1.25 : 0.75,
                                }}
                                transition={{ duration: 0.25, ease: "easeOut" }}
                                style={{ backgroundColor: item.glowColor }}
                                className="pointer-events-none absolute inset-0 rounded-full blur-xl"
                              />

                              {/* Ambient Levitation + Magnetic Hover Lift */}
                              <motion.div
                                animate={
                                  shouldReduceMotion
                                    ? undefined
                                    : isHovered
                                      ? { y: -6, scale: 1.18, rotate: 0 }
                                      : {
                                          y: [0, -4.5, 0],
                                          rotate: [0, -1.5, 0, 1.5, 0],
                                          scale: 1,
                                        }
                                }
                                transition={
                                  isHovered
                                    ? {
                                        type: "spring",
                                        stiffness: 420,
                                        damping: 18,
                                      }
                                    : {
                                        y: {
                                          duration: floatDuration,
                                          repeat: Infinity,
                                          ease: "easeInOut",
                                          delay: floatDelay,
                                        },
                                        rotate: {
                                          duration: floatDuration * 1.35,
                                          repeat: Infinity,
                                          ease: "easeInOut",
                                          delay: floatDelay,
                                        },
                                        scale: { duration: 0.2 },
                                      }
                                }
                                className="relative z-10 flex items-center justify-center"
                              >
                                <Icon
                                  className={cn(
                                    "w-10 h-10 sm:w-11 sm:h-11 object-contain transition-[filter] duration-300",
                                    isHovered
                                      ? "drop-shadow-[0_10px_18px_rgba(0,0,0,0.14)]"
                                      : "drop-shadow-[0_3px_8px_rgba(0,0,0,0.05)]",
                                    item.iconClassName
                                  )}
                                />
                              </motion.div>
                            </div>

                            {/* Technology Name */}
                            <span
                              className={cn(
                                "text-xs sm:text-[13px] font-medium transition-colors duration-200 leading-tight",
                                isHovered
                                  ? "text-zinc-950 font-semibold"
                                  : "text-zinc-700"
                              )}
                            >
                              {item.name}
                            </span>
                          </motion.button>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
