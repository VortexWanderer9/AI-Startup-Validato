"use client";

import { Download, Link2, Star } from "lucide-react";
import { useState } from "react";
import type { StartupReport } from "@/lib/types";
import { Button } from "@/components/ui/button";

export function ReportActions({ report }: { report: StartupReport }) {
  const [copied, setCopied] = useState(false);
  const [favorited, setFavorited] = useState(false);

  function exportPdf() {
    window.print();
  }

  async function copyShareLink() {
    const url = `${window.location.origin}/reports/${report.id}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  async function toggleFavorite() {
    setFavorited((current) => !current);
    await fetch("/api/favorites", {
      method: favorited ? "DELETE" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reportId: report.id })
    }).catch(() => setFavorited((current) => !current));
  }

  return (
    <div className="flex flex-wrap gap-2 print:hidden">
      <Button variant="outline" size="sm" onClick={copyShareLink}>
        <Link2 className="size-4" />
        {copied ? "Copied" : "Share"}
      </Button>
      <Button variant="outline" size="sm" onClick={toggleFavorite}>
        <Star className="size-4" />
        {favorited ? "Saved" : "Favorite"}
      </Button>
      <Button variant="outline" size="sm" onClick={exportPdf}>
        <Download className="size-4" />
        PDF
      </Button>
    </div>
  );
}
