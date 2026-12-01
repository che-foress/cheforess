import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { ResumeDownloadWidget } from "@/components/resume-download-widget";
import { Footer } from "@/components/footer/Footer";
import { DevLogsHero } from "@/components/dev-logs/dev-logs-hero";
import { DevLogsFeed } from "@/components/dev-logs/dev-logs-feed";
import { getPublishedDevLogsData } from "@/lib/dev-logs-store";

export const metadata: Metadata = {
  title: "Dev Logs | Che Foress",
  description:
    "Every problem has a story. Every solution has a lesson. Engineering notes, technical discoveries, build-in-public updates, and video explanations.",
};

async function DevLogsContent() {
  const data = await getPublishedDevLogsData();
  const articleCount = data.entries.filter((e) => e.format === "article").length;
  const videoCount = data.entries.filter((e) => e.format === "video").length;

  return (
    <main>
      <DevLogsHero
        subheadline={data.subheadline}
        articleCount={articleCount}
        videoCount={videoCount}
      />
      <DevLogsFeed logs={data.entries} />
    </main>
  );
}

export default function DevLogsPage() {
  return (
    <div className="relative min-h-screen bg-white text-zinc-900 selection:bg-zinc-900 selection:text-white">
      <Navbar stage="ready" />
      <ResumeDownloadWidget visible />
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 pt-40 pb-24">
            <div className="h-8 w-48 rounded-full bg-zinc-100 animate-pulse mb-6" />
            <div className="h-14 w-full max-w-2xl rounded-2xl bg-zinc-100 animate-pulse" />
          </div>
        }
      >
        <DevLogsContent />
      </Suspense>
      <Footer />
    </div>
  );
}
