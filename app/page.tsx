"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HeroShapeImage } from "@/components/hero-shape-image";
import {
  SystemFeatureCard,
  FullstackGraphic,
  AIGraphic,
  AutomationGraphic,
  IntegrationGraphic,
} from "@/components/system-feature-card";
import { NeuralNetworkBackground } from "@/components/neural-network-animation";
import { TechInnovationSection } from "@/components/tech-innovation-section";
import { TechnicalArsenalSection } from "@/components/technical-arsenal-section";
import { ExperienceJourneyTable } from "@/components/experience-journey/ExperienceJourneyTable";
import { ContactSection } from "@/components/contact-section/ContactSection";
import { Footer } from "@/components/footer/Footer";
import { CaseStudiesSection } from "@/components/case-studies-section";
import { AllCaseStudiesSection } from "@/components/all-case-studies-section";
import { Navbar } from "@/components/navbar";
import { ResumeDownloadWidget } from "@/components/resume-download-widget";
import { Preloader } from "@/components/preloader/preloader";
import { NatureTreeLoader } from "@/components/preloader/nature-tree-loader";
import {
  FadeIn,
  StaggerItem,
  ScaleOnHover,
} from "@/components/motion/motion-elements";
import {
  SequentialTypewriter,
  WordStagger,
} from "@/components/motion/text-animations";
import { cn } from "@/lib/utils";

export default function Home() {
  const [stage, setStage] = useState<"greetings" | "tree" | "ready">("greetings");

  // Lock body scroll while intro animations are running
  useEffect(() => {
    if (stage !== "ready") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [stage]);

  const handleGreetingsComplete = () => {
    setStage("tree");
  };

  const handleTreeComplete = () => {
    setStage("ready");
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {/* Stage 1: Multilingual Greetings Loading Page (first animation) */}
        {stage === "greetings" && (
          <Preloader
            key="greetings"
            onComplete={handleGreetingsComplete}
          />
        )}

        {/* Stage 2: Nature Tree Name Loading Page (second animation) */}
        {stage === "tree" && (
          <NatureTreeLoader
            key="tree"
            onComplete={handleTreeComplete}
          />
        )}
      </AnimatePresence>

      {/* Main Portfolio Content (Reveals promptly when loading sequence completes) */}
      <div
        className={cn(
          "relative min-h-screen bg-white text-zinc-900 selection:bg-zinc-900 selection:text-white transition-opacity duration-300",
          stage === "ready"
            ? "opacity-100"
            : "opacity-0 pointer-events-none h-screen overflow-hidden"
        )}
      >
        {/* Subtle Ambient Background Gradients for Light Canvas */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-40">
          <div className="absolute -top-40 -left-40 h-[550px] w-[550px] rounded-full bg-gradient-to-tr from-violet-200/50 to-indigo-100/0 blur-[130px]" />
          <div className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-gradient-to-bl from-emerald-200/40 to-teal-100/0 blur-[140px]" />
          <div className="absolute -bottom-40 left-1/3 h-[500px] w-[500px] rounded-full bg-gradient-to-t from-blue-100/50 to-transparent blur-[140px]" />
        </div>

        {/* Modular Morphing Navbar */}
        <Navbar stage={stage} />

        {/* Floating Middle-Right Resume Download Trigger & Popup */}
        <ResumeDownloadWidget visible={stage === "ready"} />

        {/* Hero Section */}
        <main
          id="about"
          className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-36 sm:pt-44 md:pt-48 pb-20 sm:pb-28 flex flex-col items-center text-center"
        >
          <motion.div
            initial="hidden"
            animate={stage === "ready" ? "visible" : "hidden"}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.08,
                  delayChildren: 0.04,
                },
              },
            }}
            className="flex flex-col items-center max-w-5xl xl:max-w-6xl w-full"
          >
            {/* Main Headline with Typewriter Animation */}
            <StaggerItem>
              <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
                <SequentialTypewriter
                  key={stage}
                  lines={[
                    {
                      text: "Fullstack thinking.",
                      className:
                        "text-[0.84em] font-bold text-zinc-900 tracking-[-0.02em]",
                    },
                    {
                      text: "Intelligent building.",
                      className: "text-[#f1204a] mt-1 sm:mt-1.5",
                    },
                  ]}
                  active={stage === "ready"}
                  startDelay={0}
                  charSpeed={18}
                  pauseBetweenLines={80}
                  cursorColor="#f1204a"
                />
              </h1>
            </StaggerItem>

            {/* Central Cutout Portrait / Image Shape */}
            <StaggerItem>
              <ScaleOnHover
                scale={1.06}
                className="my-8 sm:my-11 relative cursor-pointer select-none"
              >
                <HeroShapeImage
                  src="/hero-image.png"
                  alt="Case studies highlight"
                />
              </ScaleOnHover>
            </StaggerItem>

            {/* Subtext Description with Kinetic Word Reveal */}
            <StaggerItem>
              <p className="text-sm sm:text-base md:text-lg text-zinc-600 max-w-2xl mx-auto leading-relaxed">
                <WordStagger
                  text="Creating end-to-end applications that combine exceptional user experiences, reliable infrastructure and intelligent technology."
                  active={stage === "ready"}
                  delay={0.28}
                  staggerDelay={0.016}
                />
              </p>
            </StaggerItem>
          </motion.div>
        </main>

        {/* 30% / 70% Smarter Systems Section with Neural Network Animation Running Right to Left in Background (White Site Canvas) */}
        <section className="relative w-full max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 mt-4 sm:mt-6 md:mt-8 lg:mt-10 pb-24 sm:pb-32 overflow-hidden">
          {/* Full Background Neural Network Animation (Running from Right to Left across White Canvas) */}
          <NeuralNetworkBackground opacity={0.8} theme="light" />

          {/* Foreground Content */}
          <FadeIn delay={0.15}>
            <div className="relative z-10 flex flex-col lg:flex-row items-start gap-8 lg:gap-10 xl:gap-14 w-full text-left">
              {/* Left Column (~30%) */}
              <div className="w-full lg:w-[32%] xl:w-[30%] shrink-0 flex flex-col justify-start py-2">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-tight text-zinc-950 leading-[1.14]">
                    I don&apos;t just build software.
                    <br />
                    <span className="text-[#f1204a]">I build smarter systems.</span>
                  </h2>
                  <p className="mt-5 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-md">
                    I believe technology should do more than solve problems. It should eliminate unnecessary complexity, automate repetitive processes and create systems that work intelligently.
                  </p>
                </div>
              </div>

              {/* Right Column (~70% Grid) */}
              <div className="w-full lg:w-[68%] xl:w-[70%] flex-1 flex flex-col min-w-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-8 sm:gap-y-10 lg:gap-x-8 xl:gap-x-10 w-full">
                  {/* Item 1: Fullstack Engineering */}
                  <SystemFeatureCard
                    graphic={<FullstackGraphic />}
                    title="Fullstack Engineering"
                    subtitle="Building from end to end."
                    description="Developing complete digital products, from intuitive frontend experiences to scalable backend architectures."
                  />

                  {/* Item 2: AI & Intelligent Systems */}
                  <SystemFeatureCard
                    graphic={<AIGraphic />}
                    title="AI & Intelligent Systems"
                    subtitle="Making technology smarter."
                    description="Integrating AI capabilities into applications to create intelligent, adaptive and data-driven experiences."
                  />

                  {/* Item 3: Automation & Workflows */}
                  <SystemFeatureCard
                    graphic={<AutomationGraphic />}
                    title="Automation & Workflows"
                    subtitle="Less manual work. More possibilities."
                    description="Designing intelligent automations, connecting different systems and eliminating repetitive processes to make operations faster and more efficient."
                  />

                  {/* Item 4: Systems Integration */}
                  <SystemFeatureCard
                    graphic={<IntegrationGraphic />}
                    title="Systems Integration"
                    subtitle="Making everything work together."
                    description="Connecting APIs, platforms, services and tools to create seamless ecosystems where information and processes flow effortlessly."
                  />
                </div>

                {/* Show more button */}
                <div className="mt-10 w-full">
                  <button
                    type="button"
                    className="w-full py-3.5 rounded-full bg-zinc-100/90 hover:bg-zinc-200 text-zinc-900 font-semibold text-sm transition-colors text-center shadow-2xs"
                  >
                    Show more
                  </button>
                </div>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Technology is my tool. Innovation is my approach. */}
        <TechInnovationSection />

        {/* Featured Case Studies / Showcase */}
        <CaseStudiesSection />

        {/* All Case Studies Directory */}
        <AllCaseStudiesSection />

        {/* Technical Arsenal: The tools behind the ideas. */}
        <TechnicalArsenalSection />
        {/* Experience & Journey Section */}
        <ExperienceJourneyTable />
        <ContactSection />
        <Footer />
      </div>
    </>
  );
}
