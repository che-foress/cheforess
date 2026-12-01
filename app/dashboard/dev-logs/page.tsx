import type { Metadata } from "next";
import { Suspense } from "react";
import { getDevLogsData } from "@/lib/dev-logs-store";
import { DevLogsAdminClient } from "@/components/dashboard/dev-logs-admin";

export const metadata: Metadata = {
  title: "Dashboard → Dev Logs | Che Foress",
  description:
    "Create, edit, reorder, and publish developer journal articles and video explanations.",
};

async function AdminContent() {
  const data = await getDevLogsData();
  return <DevLogsAdminClient initialData={data} />;
}

export default function DashboardDevLogsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center text-sm text-zinc-500">
          Loading Dev Logs CMS...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
