import { AnalyzerForm } from "@/components/analyzer-form";

export default function ComparePage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-8">
      <div className="mb-8">
        <p className="text-sm text-primary">Side-by-side testing</p>
        <h1 className="text-3xl font-semibold">Compare two startup ideas</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Run one idea, then regenerate with another. Saved reports can be opened side by side from your browser tabs or dashboard.
        </p>
      </div>
      <div className="grid gap-8 xl:grid-cols-2">
        <AnalyzerForm />
        <AnalyzerForm />
      </div>
    </main>
  );
}
