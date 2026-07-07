"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Loader2, RefreshCcw, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { groqModels } from "@/lib/models";
import type { StartupInput, StartupReport } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { SegmentControl } from "@/components/ui/tabs";
import { ReportView } from "@/components/report-view";

const examples = [
  "AI that automatically creates YouTube thumbnails for creators",
  "A payroll platform for remote teams in Latin America",
  "A marketplace for surplus restaurant food sold before closing",
  "Compliance copilot for small healthcare clinics"
];

const emptyInput: StartupInput = {
  startupName: "",
  pitch: "",
  problem: "",
  targetCustomers: "",
  solution: "",
  country: "United States",
  industry: "SaaS",
  revenueModel: "Subscription",
  website: "",
  competitors: "",
  mode: "founder",
  model: groqModels[0].id
};

export function AnalyzerForm() {
  const [input, setInput] = useState<StartupInput>(emptyInput);
  const [report, setReport] = useState<StartupReport | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const canSubmit = useMemo(
    () => input.startupName && input.pitch && input.problem && input.targetCustomers && input.solution,
    [input]
  );

  function update<K extends keyof StartupInput>(key: K, value: StartupInput[K]) {
    setInput((current) => ({ ...current, [key]: value }));
  }

  function applyExample(example: string) {
    setInput((current) => ({
      ...current,
      startupName: example.split(" ").slice(0, 3).join(" "),
      pitch: example,
      problem: `The target customers waste time or money solving this manually today: ${example}. Existing workflows are fragmented, expensive, or hard to measure.`,
      targetCustomers: "Early-stage teams, operators, and prosumers with recurring workflow pain",
      solution: `A focused product that automates the painful workflow and gives users measurable improvement around ${example}.`
    }));
  }

  async function analyze() {
    setIsLoading(true);
    setError("");
    setReport(null);
    setStatus("Starting analysis");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input)
      });

      if (!response.ok || !response.body) {
        const payload = await response.json().catch(() => ({ error: "Unable to start analysis." }));
        throw new Error(typeof payload.error === "string" ? payload.error : "Please complete all required fields.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split("\n\n");
        buffer = events.pop() ?? "";

        for (const eventText of events) {
          const event = eventText.match(/^event: (.+)$/m)?.[1];
          const dataText = eventText.match(/^data: (.+)$/m)?.[1];
          if (!event || !dataText) continue;
          const data = JSON.parse(dataText);

          if (event === "status") setStatus(data.message);
          if (event === "report") setReport(data);
          if (event === "error") throw new Error(data.message);
        }
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Analysis failed.");
    } finally {
      setIsLoading(false);
      setStatus("");
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="p-4 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Startup brief</h2>
              <p className="text-sm text-muted-foreground">Structured inputs produce sharper investor analysis.</p>
            </div>
            <Sparkles className="size-5 text-primary" />
          </div>

          <div className="grid gap-4">
            <Input placeholder="Startup name" value={input.startupName} onChange={(e) => update("startupName", e.target.value)} />
            <Textarea placeholder="One-line pitch" value={input.pitch} onChange={(e) => update("pitch", e.target.value)} />
            <Textarea placeholder="Problem" value={input.problem} onChange={(e) => update("problem", e.target.value)} />
            <Textarea placeholder="Solution" value={input.solution} onChange={(e) => update("solution", e.target.value)} />
            <Input placeholder="Target customers" value={input.targetCustomers} onChange={(e) => update("targetCustomers", e.target.value)} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input placeholder="Country" value={input.country} onChange={(e) => update("country", e.target.value)} />
              <Input placeholder="Industry" value={input.industry} onChange={(e) => update("industry", e.target.value)} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input placeholder="Revenue model" value={input.revenueModel} onChange={(e) => update("revenueModel", e.target.value)} />
              <Select value={input.model} onChange={(e) => update("model", e.target.value)}>
                {groqModels.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.name}
                  </option>
                ))}
              </Select>
            </div>
            <Input placeholder="Optional website" value={input.website} onChange={(e) => update("website", e.target.value)} />
            <Input placeholder="Optional competitors" value={input.competitors} onChange={(e) => update("competitors", e.target.value)} />
            <SegmentControl
              value={input.mode}
              onChange={(value) => update("mode", value)}
              options={[
                { label: "Founder", value: "founder" },
                { label: "Investor", value: "investor" },
                { label: "Developer", value: "developer" }
              ]}
            />

            <div className="grid gap-2">
              {examples.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => applyExample(example)}
                  className="rounded-md border bg-background/30 px-3 py-2 text-left text-xs text-muted-foreground transition hover:text-foreground"
                >
                  {example}
                </button>
              ))}
            </div>

            {error ? <p className="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p> : null}

            <Button size="lg" onClick={analyze} disabled={!canSubmit || isLoading}>
              {isLoading ? <Loader2 className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
              {isLoading ? status || "Analyzing" : "Analyze startup"}
            </Button>
          </div>
        </Card>
      </motion.div>

      <AnimatePresence mode="wait">
        {report ? (
          <motion.div key="report" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <ReportView report={report} />
          </motion.div>
        ) : (
          <motion.div key="empty" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <Card className="grid min-h-[620px] place-items-center p-8 text-center">
              <div>
                <RefreshCcw className="mx-auto size-10 text-primary" />
                <h2 className="mt-5 text-2xl font-semibold">Your report appears here</h2>
                <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
                  StartupSense will score the idea, map the market, compare competitors, identify risks, and produce a founder-ready execution plan.
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
