import Link from "next/link";
import { BarChart3, Heart, History, Plus } from "lucide-react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <Card className="max-w-md text-center">
          <CardHeader>
            <CardTitle>Dashboard requires sign in</CardTitle>
            <CardDescription>Use a magic link to save history, favorites, and settings.</CardDescription>
          </CardHeader>
          <Button asChild>
            <Link href="/auth">Sign in</Link>
          </Button>
        </Card>
      </main>
    );
  }

  const { data: reports } = await supabase
    .from("startup_reports")
    .select("id,title,created_at,mode,report")
    .eq("user_id", userData.user.id)
    .order("created_at", { ascending: false });

  const { count: favoriteCount } = await supabase
    .from("favorites")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userData.user.id);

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
          <div className="mt-3 text-2xl font-semibold">{reports?.length ?? 0}</div>
          <p className="text-sm text-muted-foreground">Reports</p>
        </Card>
        <Card>
          <Heart className="size-5 text-primary" />
          <div className="mt-3 text-2xl font-semibold">{favoriteCount ?? 0}</div>
          <p className="text-sm text-muted-foreground">Favorites</p>
        </Card>
        <Card>
          <History className="size-5 text-primary" />
          <div className="mt-3 text-2xl font-semibold">60s</div>
          <p className="text-sm text-muted-foreground">Target analysis time</p>
        </Card>
      </div>

      <div className="grid gap-4">
        {(reports ?? []).map((row) => (
          <Link key={row.id} href={`/reports/${row.id}`} className="glass rounded-lg p-5 transition hover:border-primary/40">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-medium">{row.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {formatDate(row.created_at)} · {row.mode} mode
                </p>
              </div>
              <div className="text-2xl font-semibold">{row.report?.overallScore ?? "--"}</div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
