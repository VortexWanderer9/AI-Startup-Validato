import Link from "next/link";
import { BarChart3, Heart, History, Plus } from "lucide-react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <Card className="max-w-md text-center">
          <CardHeader>
            <CardTitle>Dashboard requires sign in</CardTitle>
            <CardDescription>Sign in to save history, favorites, and settings.</CardDescription>
          </CardHeader>
          <Button asChild>
            <Link href="/auth">Sign in</Link>
          </Button>
        </Card>
      </main>
    );
  }

  const [reports, favoriteCount] = await Promise.all([
    prisma.startupReport.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        createdAt: true,
        mode: true,
        report: true
      }
    }),
    prisma.favorite.count({
      where: { userId: session.user.id }
    })
  ]);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-primary">Dashboard</p>
          <h1 className="text-3xl font-semibold">Startup reports</h1>
        </div>
        <Button asChild>
          <Link href="/"><Plus className="size-4" /> New analysis</Link>
        </Button>
      </div>

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <Card>
          <BarChart3 className="size-5 text-primary" />
          <div className="mt-3 text-2xl font-semibold">{reports.length}</div>
          <p className="text-sm text-muted-foreground">Reports</p>
        </Card>
        <Card>
          <Heart className="size-5 text-primary" />
          <div className="mt-3 text-2xl font-semibold">{favoriteCount}</div>
          <p className="text-sm text-muted-foreground">Favorites</p>
        </Card>
        <Card>
          <History className="size-5 text-primary" />
          <div className="mt-3 text-2xl font-semibold">60s</div>
          <p className="text-sm text-muted-foreground">Target analysis time</p>
        </Card>
      </div>

      <div className="grid gap-4">
        {reports.map((row) => (
          <Link key={row.id} href={`/reports/${row.id}`} className="glass rounded-lg p-5 transition hover:border-primary/40">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-medium">{row.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {formatDate(row.createdAt)} · {row.mode} mode
                </p>
              </div>
              <div className="text-2xl font-semibold">
                {typeof row.report === "object" && row.report && "overallScore" in row.report
                  ? String(row.report.overallScore)
                  : "--"}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
