import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="glass max-w-md rounded-lg p-8 text-center">
        <p className="text-sm font-medium text-primary">404</p>
        <h1 className="mt-3 text-3xl font-semibold">Report not found</h1>
        <p className="mt-3 text-muted-foreground">
          The analysis may be private, deleted, or still generating.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Analyze a new idea</Link>
        </Button>
      </div>
    </main>
  );
}
