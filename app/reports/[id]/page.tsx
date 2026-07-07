import { notFound } from "next/navigation";
import { ReportView } from "@/components/report-view";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { StartupReport } from "@/lib/types";

export default async function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();

  const { data } = await supabase
    .from("startup_reports")
    .select("report,is_public,user_id")
    .eq("id", id)
    .single();

  if (!data || (!data.is_public && data.user_id !== userData.user?.id)) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-8">
      <ReportView report={data.report as StartupReport} />
    </main>
  );
}
