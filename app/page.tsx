import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Shield, Timer, TrendingUp } from "lucide-react";
import { AnalyzerForm } from "@/components/analyzer-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const testimonials = [
  ["Maya, SaaS founder", "It gave us the uncomfortable truth before we spent six weeks building the wrong MVP."],
  ["Jordan, angel investor", "The risk section feels like a first investment memo draft."],
  ["Priya, product lead", "The roadmap turned a vague AI idea into a testable four-week plan."]
];

const faqs = [
  ["Does it replace customer discovery?", "No. It accelerates the first pass so you can enter interviews with sharper assumptions."],
  ["What models are supported?", "StartupSense ships with Groq model selection and stores the chosen model with each report."],
  ["Can I export reports?", "Yes. Use the PDF action on any generated report, and authenticated reports can be saved or shared."]
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-sm font-semibold tracking-wide">
          StartupSense AI
        </Link>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link href="/compare">Compare</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard">Dashboard</Link>
          </Button>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-8">
        <div className="mb-10 max-w-4xl">
          <Badge className="border-primary/30 text-primary">
            <Timer className="mr-1 size-3" />
            Validate your startup idea in under 60 seconds.
          </Badge>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Know if your startup is worth building.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            Get a venture-style report with market sizing, competitor analysis, monetization logic, risks, and a practical MVP roadmap.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><CheckCircle2 className="size-4 text-primary" />YC-style critique</span>
            <span className="flex items-center gap-2"><TrendingUp className="size-4 text-primary" />Animated charts</span>
            <span className="flex items-center gap-2"><Shield className="size-4 text-primary" />Supabase history</span>
          </div>
        </div>
        <AnalyzerForm />
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-12 md:grid-cols-3">
        {testimonials.map(([name, quote]) => (
          <div key={name} className="glass rounded-lg p-5">
            <p className="text-sm leading-6 text-muted-foreground">“{quote}”</p>
            <p className="mt-4 text-sm font-medium">{name}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-5 md:grid-cols-3">
          {faqs.map(([question, answer]) => (
            <div key={question} className="rounded-lg border bg-background/30 p-5">
              <h3 className="font-medium">{question}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{answer}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground">
        <span>StartupSense AI</span>
        <Link href="/auth" className="flex items-center gap-1 hover:text-foreground">
          Sign in to save reports <ArrowUpRight className="size-3" />
        </Link>
      </footer>
    </main>
  );
}
