import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { ResumeDownloadWidget } from "@/components/resume-download-widget";
import { Footer } from "@/components/footer/Footer";
import { ProjectDetailView } from "@/components/projects/project-detail-view";
import {
  getAllProjects,
  getProjectBySlug,
  getRelatedProjects,
} from "@/lib/projects-data";

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found | Che Foress" };
  }
  return {
    title: `${project.title} — Case Study | Che Foress`,
    description: project.description,
  };
}

async function ProjectPageBody({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(project);

  return (
    <ProjectDetailView project={project} relatedProjects={relatedProjects} />
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="relative min-h-screen bg-white text-zinc-900 selection:bg-zinc-900 selection:text-white">
      <Navbar stage="ready" />
      <ResumeDownloadWidget visible />
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8 lg:px-10 pt-36 pb-24">
            <div className="mb-6 h-8 w-44 rounded-full bg-zinc-100 animate-pulse" />
            <div className="mb-8 h-12 w-full max-w-2xl rounded-2xl bg-zinc-100 animate-pulse" />
            <div className="aspect-video w-full rounded-3xl bg-zinc-100 animate-pulse" />
          </div>
        }
      >
        <ProjectPageBody params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
