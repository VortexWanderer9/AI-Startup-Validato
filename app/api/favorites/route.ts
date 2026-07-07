import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const { reportId } = await request.json();
  const supabase = createSupabaseAdminClient();
  const auth = await createSupabaseServerClient();
  const { data } = await auth.auth.getUser();

  if (!supabase || !data.user || !reportId) {
    return NextResponse.json({ error: "Authentication, Supabase, and reportId are required." }, { status: 400 });
  }

  const { error } = await supabase.from("favorites").upsert({
    user_id: data.user.id,
    report_id: reportId
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const { reportId } = await request.json();
  const supabase = createSupabaseAdminClient();
  const auth = await createSupabaseServerClient();
  const { data } = await auth.auth.getUser();

  if (!supabase || !data.user || !reportId) {
    return NextResponse.json({ error: "Authentication, Supabase, and reportId are required." }, { status: 400 });
  }

  const { error } = await supabase
    .from("favorites")
    .delete()
    .eq("user_id", data.user.id)
    .eq("report_id", reportId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
