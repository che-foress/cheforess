import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { ResumeDownloadWidget } from "@/components/resume-download-widget";
import { Footer } from "@/components/footer/Footer";
import { ExpertisePageView } from "@/components/expertise/expertise-page-view";
import { getPublishedExpertiseData } from "@/lib/expertise-store";

export const metadata: Metadata = {
  title: "Expertise | Che Foress",
  description:
    "Core fullstack and backend engineering capabilities, technical arsenal, workflow approach, and active learning tracks.",
};

async function ExpertiseContent() {
  const data = await getPublishedExpertiseData();
  return <ExpertisePageView data={data} />;
}

export default function ExpertisePage() {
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
        <ExpertiseContent />
      </Suspense>
      <Footer />
    </div>
  );
}
