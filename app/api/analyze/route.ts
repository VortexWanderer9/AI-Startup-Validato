import { NextResponse } from "next/server";
import { generateStartupReport } from "@/lib/ai/report";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { startupInputSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const maxDuration = 60;

const encoder = new TextEncoder();

function sse(event: string, data: unknown) {
  return encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = startupInputSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  const stream = new ReadableStream({
    async start(controller) {
      try {
        controller.enqueue(sse("status", { message: "Reading startup inputs" }));
        controller.enqueue(sse("status", { message: "Benchmarking market, competitors, and risks" }));

        const report = await generateStartupReport(parsed.data);
        controller.enqueue(sse("status", { message: "Saving report" }));

        const supabase = createSupabaseAdminClient();
        const authClient = await createSupabaseServerClient();
        const { data } = await authClient.auth.getUser();

        if (supabase) {
          await supabase.from("startup_reports").insert({
            id: report.id,
            user_id: data.user?.id ?? null,
            title: report.startupName,
            input: report.input,
            report,
            mode: report.mode,
            model: parsed.data.model,
            is_public: false
          });

          if (data.user?.id) {
            await supabase.from("history").insert({
              user_id: data.user.id,
              report_id: report.id,
              action: "created"
            });
          }
        }

        controller.enqueue(sse("report", report));
        controller.enqueue(sse("done", { id: report.id }));
      } catch (error) {
        const message = error instanceof Error ? error.message : "Analysis failed.";
        controller.enqueue(sse("error", { message }));
      } finally {
        controller.close();
      }
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive"
    }
  });
}
