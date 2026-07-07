import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { ReportView } from "@/components/report-view";
import { authOptions } from "@/lib/auth/options";
import { prisma } from "@/lib/prisma";
import type { StartupReport } from "@/lib/types";

export default async function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);

  const data = await prisma.startupReport.findUnique({
    where: { id },
    select: {
      report: true,
      isPublic: true,
      userId: true
    }
  });

  if (!data || (!data.isPublic && data.userId !== session?.user?.id)) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-8">
      <ReportView report={data.report as StartupReport} />
    </main>
  );
}
