"use client";

import { Bar, BarChart, CartesianGrid, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { StartupReport } from "@/lib/types";

export function ScoreBarChart({ report }: { report: StartupReport }) {
  const data = [
    { name: "Overall", score: report.overallScore },
    { name: "Money", score: report.monetization.score },
    { name: "Investor", score: report.investor.score },
    { name: "Success", score: report.successProbability.score }
  ];

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
          <XAxis dataKey="name" tickLine={false} axisLine={false} />
          <YAxis domain={[0, 100]} tickLine={false} axisLine={false} />
          <Tooltip cursor={{ fill: "rgba(255,255,255,0.06)" }} />
          <Bar dataKey="score" radius={[6, 6, 0, 0]} fill="hsl(var(--primary))" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RiskRadar({ report }: { report: StartupReport }) {
  const riskScore = (items: string[]) => Math.min(100, 35 + items.length * 13);
  const data = [
    { subject: "Technical", risk: riskScore(report.risks.technical) },
    { subject: "Market", risk: riskScore(report.risks.market) },
    { subject: "Legal", risk: riskScore(report.risks.legal) },
    { subject: "Financial", risk: riskScore(report.risks.financial) },
    { subject: "Hiring", risk: riskScore(report.risks.hiring) }
  ];

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <RadarChart data={data}>
          <PolarGrid opacity={0.25} />
          <PolarAngleAxis dataKey="subject" />
          <Radar dataKey="risk" stroke="hsl(var(--accent))" fill="hsl(var(--accent))" fillOpacity={0.24} />
          <Tooltip />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
