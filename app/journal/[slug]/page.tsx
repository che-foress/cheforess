import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { ResumeDownloadWidget } from "@/components/resume-download-widget";
import { Footer } from "@/components/footer/Footer";
import { EpisodeDetailView } from "@/components/journal/episode-detail-view";
import { getEpisodeBySlug, getPublishedEpisodes } from "@/lib/journal-store";

export async function generateStaticParams() {
  const episodes = await getPublishedEpisodes();
  return episodes.map((ep) => ({ slug: ep.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const episode = await getEpisodeBySlug(slug);
  if (!episode) {
    return { title: "Episode Not Found | Che Foress" };
  }
  return {
    title: `${episode.title} | Che Foress`,
    description: episode.description,
  };
}

async function EpisodePageBody({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const episodes = await getPublishedEpisodes();
  const idx = episodes.findIndex((ep) => ep.slug === slug);

  if (idx === -1) {
    notFound();
  }

  const episode = episodes[idx];
  const prevEpisode = idx > 0 ? episodes[idx - 1] : null;
  const nextEpisode = idx < episodes.length - 1 ? episodes[idx + 1] : null;

  const sameCategory = episodes.filter(
    (ep) => ep.id !== episode.id && ep.category === episode.category
  );
  const fallbackOthers = episodes.filter(
    (ep) => ep.id !== episode.id && ep.category !== episode.category
  );
  const relatedEpisodes = [...sameCategory, ...fallbackOthers].slice(0, 3);

  return (
    <EpisodeDetailView
      episode={episode}
      prevEpisode={prevEpisode}
      nextEpisode={nextEpisode}
      relatedEpisodes={relatedEpisodes}
    />
  );
}

export default function EpisodeDetailPage({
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
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 pt-36 pb-24">
            <div className="h-8 w-44 rounded-full bg-zinc-100 animate-pulse mb-6" />
            <div className="h-12 w-full max-w-2xl rounded-2xl bg-zinc-100 animate-pulse mb-8" />
            <div className="aspect-video w-full rounded-2xl bg-zinc-100 animate-pulse" />
          </div>
        }
      >
        <EpisodePageBody params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
