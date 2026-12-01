import type { Metadata } from "next";
import { Suspense } from "react";
import { getJournalData } from "@/lib/journal-store";
import { JournalAdminClient } from "@/components/dashboard/journal-admin";

export const metadata: Metadata = {
  title: "Dashboard → Video Journal | Che Foress",
  description:
    "Create, edit, publish, and manage Video Journal episodes, thumbnails, transcripts, and video links.",
};

async function AdminContent() {
  const data = await getJournalData();
  return <JournalAdminClient initialData={data} />;
}

export default function DashboardJournalPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center text-sm text-zinc-500">
          Loading Video Journal Manager...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
