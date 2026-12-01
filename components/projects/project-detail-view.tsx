"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  ExternalLink,
  GitBranch,
  Layers,
  Lock,
  Network,
  Sparkles,
  UserCheck,
  Wrench,
} from "lucide-react";
import type { ProjectCaseStudy, ProjectStatus } from "@/lib/projects-types";
import { ProjectVideoSection } from "@/components/projects/project-video-player";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STATUS_BADGE: Record<ProjectStatus, string> = {
  Completed: "border-emerald-200 bg-emerald-50 text-emerald-700",
  "In Development": "border-amber-200 bg-amber-50 text-amber-700",
  Prototype: "border-zinc-200 bg-zinc-100 text-zinc-700",
};

function SectionLabel({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div className="mb-3 flex items-center gap-2.5">
      <span className="font-mono text-xs font-bold text-[#f1204a]">
        {number}
      </span>
      <span className="h-px w-6 bg-zinc-300" />
      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
        {label}
      </span>
    </div>
  );
}

export function ProjectDetailView({
  project,
  relatedProjects,
}: {
  project: ProjectCaseStudy;
  relatedProjects: ProjectCaseStudy[];
}) {
  const prefersReduced = useReducedMotion();

  const hasDatabaseRelationships =
    project.architectureSpec.databaseRelationships.length > 0;
  const hasExternalIntegrations =
    project.architectureSpec.externalIntegrations.length > 0;
  const hasCompletedIntegrations =
    project.resultsAndStatus.completedIntegrations.length > 0;
  const hasFutureImprovements =
    project.resultsAndStatus.futureImprovements.length > 0;

  return (
    <main className="relative bg-white pt-28 sm:pt-36 pb-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Return Navigation */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#f1204a]/50 hover:text-[#f1204a]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Case Studies</span>
          </Link>

          <span className="font-mono text-[11px] text-zinc-400">
            /projects/{project.slug}
          </span>
        </motion.div>

        {/* 01. PROJECT HERO */}
        <motion.header
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: EASE_OUT_EXPO }}
        >
          <div className="max-w-4xl">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#f1204a] px-3 py-1 text-[11px] font-semibold text-white">
                {project.category}
              </span>
              <span
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${STATUS_BADGE[project.status]}`}
              >
                {project.status}
              </span>
              {project.duration && (
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                  <Clock className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{project.duration}</span>
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-zinc-950 sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              {project.description}
            </p>

            {/* Role + Tech Stack + Action Links */}
            <div className="mt-7 grid grid-cols-1 gap-6 border-y border-zinc-200/80 py-5 sm:grid-cols-12">
              <div className="sm:col-span-6">
                <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f1204a]">
                  <UserCheck className="h-3.5 w-3.5" />
                  <span>My Role</span>
                </p>
                <p className="text-xs leading-relaxed text-zinc-800 sm:text-sm">
                  {project.myRole}
                </p>
              </div>

              <div className="sm:col-span-6">
                <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  Technologies Used
                </p>
                <div className="flex flex-wrap items-center gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-xs font-medium text-zinc-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {(project.liveDemoUrl || project.githubUrl) && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.liveDemoUrl && (
                  <Link
                    href={project.liveDemoUrl}
                    className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#f1204a]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Live Demo</span>
                  </Link>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-950"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>GitHub Repository</span>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Large Screenshot / Visual Centerpiece */}
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-100 shadow-xs sm:mt-10 sm:rounded-3xl">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
        </motion.header>

        {/* 02. PROJECT OVERVIEW */}
        <section className="mt-16 sm:mt-20">
          <SectionLabel number="02" label="Project Overview" />
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            Purpose &amp; Context
          </h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-zinc-700 sm:text-base">
            {project.overview}
          </p>
        </section>

        {/* 03. THE PROBLEM & 04. THE SOLUTION */}
        <section className="mt-14 grid grid-cols-1 gap-8 border-t border-zinc-200/80 pt-14 lg:grid-cols-2 lg:gap-12">
          <div>
            <SectionLabel number="03" label="The Problem" />
            <h3 className="font-display text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl">
              What Needed Solving
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-[15px]">
              {project.problem}
            </p>
          </div>

          <div>
            <SectionLabel number="04" label="The Solution" />
            <h3 className="font-display text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl">
              Engineering Approach
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-[15px]">
              {project.solution}
            </p>
          </div>
        </section>

        {/* 05. KEY FEATURES */}
        <section className="mt-16 border-t border-zinc-200/80 pt-14 sm:mt-20">
          <SectionLabel number="05" label="Key Features" />
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            Core Capabilities
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.keyFeatures.map((feature, idx) => (
              <div
                key={feature.title}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50/50 p-6 transition-colors hover:border-[#f1204a]/40 hover:bg-white"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold text-[#f1204a]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-zinc-950">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 06. SYSTEM ARCHITECTURE */}
        <section className="mt-16 border-t border-zinc-200/80 pt-14 sm:mt-20">
          <SectionLabel number="06" label="System Architecture" />
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            How Components Connect
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600">
            {project.architectureSpec.diagramSummary}
          </p>

          {/* Visual Layered Architecture Diagram */}
          <div className="mt-8">
            <div className="mb-4 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              <Layers className="h-3.5 w-3.5 text-[#f1204a]" />
              <span>Architecture Flow Diagram</span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:items-stretch">
              {project.architectureSpec.nodes.map((node, idx) => (
                <div key={node.component} className="relative flex flex-col">
                  <div className="flex flex-1 flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-2xs">
                    <div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f1204a]">
                        {node.layer}
                      </span>
                      <h3 className="mt-1.5 font-display text-sm font-bold text-zinc-950">
                        {node.component}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                        {node.role}
                      </p>
                    </div>
                  </div>
                  {idx < project.architectureSpec.nodes.length - 1 && (
                    <div className="flex items-center justify-center py-1.5 text-zinc-400 md:hidden">
                      <ArrowDown className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Details Grid */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200/80 bg-white p-6">
              <div className="mb-2.5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-800">
                <Network className="h-4 w-4 text-[#f1204a]" />
                <span>Client / Server Communication</span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-600 sm:text-sm">
                {project.architectureSpec.communication}
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200/80 bg-white p-6">
              <div className="mb-2.5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-800">
                <Lock className="h-4 w-4 text-[#f1204a]" />
                <span>Authentication &amp; Validation</span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-600 sm:text-sm">
                {project.architectureSpec.authAndSecurity}
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200/80 bg-white p-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-800">
                <Cpu className="h-4 w-4 text-[#f1204a]" />
                <span>API Structure</span>
              </div>
              <ul className="space-y-2">
                {project.architectureSpec.apiStructure.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-600 sm:text-[13px]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f1204a]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {hasDatabaseRelationships && (
              <div className="rounded-2xl border border-zinc-200/80 bg-white p-6">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-800">
                  <Database className="h-4 w-4 text-[#f1204a]" />
                  <span>Database Relationships</span>
                </div>
                <ul className="space-y-2">
                  {project.architectureSpec.databaseRelationships.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-600 sm:text-[13px]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {hasExternalIntegrations && (
              <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 md:col-span-2">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-800">
                  <Wrench className="h-4 w-4 text-[#f1204a]" />
                  <span>External Integrations &amp; Pipelines</span>
                </div>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.architectureSpec.externalIntegrations.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-600 sm:text-[13px]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f1204a]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* 07. MY TECHNICAL CONTRIBUTIONS */}
        <section className="mt-16 border-t border-zinc-200/80 pt-14 sm:mt-20">
          <SectionLabel number="07" label="My Technical Contributions" />
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            What I Built &amp; Contributed Directly
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-zinc-500 sm:text-sm">
            Specific modules, API work, database structures, and engineering
            decisions I owned directly.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {project.technicalContributions.map((contribution) => (
              <li
                key={contribution}
                className="flex items-start gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-4 text-xs leading-relaxed text-zinc-800 sm:text-sm"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f1204a]" />
                <span>{contribution}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 08. FULL PROJECT VIDEO WALKTHROUGH ("See How It Works") + CHAPTERS */}
        <section
          id="video-walkthrough"
          className="mt-16 border-t border-zinc-200/80 pt-14 sm:mt-20 scroll-mt-24"
        >
          <SectionLabel number="08" label="Video Walkthrough" />
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                See How It Works
              </h2>
              {project.videoIntro && (
                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-zinc-600 sm:text-sm">
                  {project.videoIntro}
                </p>
              )}
            </div>
          </div>

          <ProjectVideoSection project={project} />
        </section>

        {/* 09. CHALLENGES & LESSONS LEARNED */}
        <section className="mt-16 border-t border-zinc-200/80 pt-14 sm:mt-20">
          <SectionLabel number="09" label="Challenges &amp; Lessons Learned" />
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            Problem-Solving Breakdown
          </h2>

          <div className="mt-7 space-y-6">
            {project.challenges.map((item, idx) => (
              <div
                key={item.challenge}
                className="rounded-2xl border border-zinc-200/80 bg-white p-6 sm:p-8"
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f1204a]">
                  Case {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      1. Challenge
                    </p>
                    <p className="text-xs leading-relaxed text-zinc-900 font-medium sm:text-[13px]">
                      {item.challenge}
                    </p>
                  </div>
                  <div>
                    <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      2. Investigation
                    </p>
                    <p className="text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
                      {item.investigation}
                    </p>
                  </div>
                  <div>
                    <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      3. Solution
                    </p>
                    <p className="text-xs leading-relaxed text-zinc-700 sm:text-[13px]">
                      {item.solution}
                    </p>
                  </div>
                  <div>
                    <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f1204a]">
                      4. Lesson
                    </p>
                    <p className="text-xs leading-relaxed text-zinc-900 font-medium sm:text-[13px]">
                      {item.lesson}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 10. RESULTS & PROJECT STATUS */}
        <section className="mt-16 border-t border-zinc-200/80 pt-14 sm:mt-20">
          <SectionLabel number="10" label="Results &amp; Project Status" />
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              Current Outcomes &amp; Status
            </h2>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_BADGE[project.status]}`}
            >
              {project.status}
            </span>
          </div>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600">
            {project.resultsAndStatus.deploymentStatus}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/50 p-6">
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-800">
                Implemented Functionality
              </p>
              <ul className="space-y-2">
                {project.resultsAndStatus.implemented.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-700"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f1204a]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {hasCompletedIntegrations && (
              <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/50 p-6">
                <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-800">
                  Completed Integrations
                </p>
                <ul className="space-y-2">
                  {project.resultsAndStatus.completedIntegrations.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-700"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {hasFutureImprovements && (
              <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/50 p-6">
                <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-800">
                  Future Improvements
                </p>
                <ul className="space-y-2">
                  {project.resultsAndStatus.futureImprovements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-700"
                    >
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* 11. RELATED PROJECTS */}
        {relatedProjects.length > 0 && (
          <section className="mt-16 border-t border-zinc-200/80 pt-14 sm:mt-20">
            <SectionLabel number="11" label="Related Projects" />
            <div className="mb-7 flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Explore Next Case Studies
              </h2>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 transition-colors hover:text-[#f1204a]"
              >
                <span>All Projects</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white p-5 transition-colors hover:border-[#f1204a]/40"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-100">
                      <Image
                        src={rel.image}
                        alt={rel.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 340px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-3.5">
                      <span className="inline-flex items-center rounded-full bg-[#f1204a] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                        {rel.category}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-zinc-950 transition-colors group-hover:text-[#f1204a]">
                      {rel.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 line-clamp-2">
                      {rel.description}
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 group-hover:text-[#f1204a]">
                    <span>Explore Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 12. FINAL CTA */}
        <section className="mt-16 rounded-3xl border border-zinc-200/80 bg-zinc-50/70 px-6 py-12 text-center sm:mt-20 sm:px-12 sm:py-16">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#f1204a]">
            12 · Next Step
          </span>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
            Have an idea that needs engineering?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-zinc-600 sm:text-base">
            Let&apos;s build something meaningful.
          </p>
          <div className="mt-7">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#f1204a]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
