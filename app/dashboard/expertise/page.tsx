import type { Metadata } from "next";
import { Suspense } from "react";
import { getExpertiseData } from "@/lib/expertise-store";
import { ExpertiseAdminClient } from "@/components/dashboard/expertise-admin";

export const metadata: Metadata = {
  title: "Dashboard → Expertise | Che Foress",
  description:
    "Manage expertise categories, capabilities, technologies, uploaded logos, tools, workflows, and currently exploring topics.",
};

async function AdminContent() {
  const data = await getExpertiseData();
  return <ExpertiseAdminClient initialData={data} />;
}

export default function DashboardExpertisePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center text-sm text-zinc-500">
          Loading Expertise Dashboard...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
