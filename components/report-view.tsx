import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ReportActions } from "@/components/report-actions";
import { RiskRadar, ScoreBarChart } from "@/components/report-charts";
import { ScoreRing } from "@/components/score-ring";
import { SectionList } from "@/components/section-list";
import { MarkdownContent } from "@/components/markdown-content";
import type { StartupReport } from "@/lib/types";
import { formatDate } from "@/lib/utils";

function TextBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <div className="text-sm leading-6 text-muted-foreground">{children}</div>
    </Card>
  );
}

function KeyValueGrid({ items }: { items: Array<[string, string]> }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-md border bg-background/25 p-3">
          <div className="text-xs font-medium uppercase text-muted-foreground">{label}</div>
          <div className="mt-1 text-sm">{value}</div>
        </div>
      ))}
    </div>
  );
}

export function ReportView({ report }: { report: StartupReport }) {
  const roadmap = [
    ["Week 1", report.mvpRoadmap.week1],
    ["Week 2", report.mvpRoadmap.week2],
    ["Week 3", report.mvpRoadmap.week3],
    ["Week 4", report.mvpRoadmap.week4]
  ] as const;

  return (
    <article className="space-y-5">
      <Card className="overflow-hidden p-0">
        <div className="grid gap-6 p-6 md:grid-cols-[auto_1fr]">
          <ScoreRing score={report.overallScore} label="Overall" />
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <Badge>{report.finalVerdict}</Badge>
                <Badge>{report.mode} mode</Badge>
                <Badge>{formatDate(report.createdAt)}</Badge>
              </div>
              <ReportActions report={report} />
            </div>
            <h2 className="text-3xl font-semibold">{report.startupName}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">{report.input.pitch}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-md border bg-background/30 p-3">
                <div className="text-2xl font-semibold">{report.monetization.score}</div>
                <div className="text-xs text-muted-foreground">Monetization</div>
              </div>
              <div className="rounded-md border bg-background/30 p-3">
                <div className="text-2xl font-semibold">{report.investor.score}</div>
                <div className="text-xs text-muted-foreground">Investor Score</div>
              </div>
              <div className="rounded-md border bg-background/30 p-3">
                <div className="text-2xl font-semibold">{report.successProbability.score}%</div>
                <div className="text-xs text-muted-foreground">Success Probability</div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 xl:grid-cols-2">
        <TextBlock title="Market Opportunity">
          <KeyValueGrid
            items={[
              ["TAM", report.marketOpportunity.tam],
              ["SAM", report.marketOpportunity.sam],
              ["SOM", report.marketOpportunity.som],
              ["Growth", report.marketOpportunity.growth]
            ]}
          />
          <ul className="mt-4 space-y-2">
            {report.marketOpportunity.futureTrends.map((trend) => (
              <li key={trend}>{trend}</li>
            ))}
          </ul>
        </TextBlock>
        <TextBlock title="Problem Validation">
          <p>{report.problemValidation.painLevel}</p>
          <p className="mt-3">{report.problemValidation.affectedUsers}</p>
          <ul className="mt-4 space-y-2">
            {report.problemValidation.currentSolutions.map((solution) => (
              <li key={solution}>{solution}</li>
            ))}
          </ul>
        </TextBlock>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <TextBlock title="Customer Persona">
          <KeyValueGrid
            items={[
              ["Primary users", report.customerPersona.primaryUsers],
              ["Age", report.customerPersona.age],
              ["Occupation", report.customerPersona.occupation],
              ["Buying behavior", report.customerPersona.buyingBehavior]
            ]}
          />
          <ul className="mt-4 space-y-2">
            {report.customerPersona.painPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </TextBlock>
        <TextBlock title="Business Model">
          <KeyValueGrid
            items={[
              ["Subscriptions", report.businessModel.subscriptions],
              ["Freemium", report.businessModel.freemium],
              ["Enterprise", report.businessModel.enterprise],
              ["Marketplace", report.businessModel.marketplace],
              ["Ads", report.businessModel.ads],
              ["Licensing", report.businessModel.licensing]
            ]}
          />
        </TextBlock>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Competitor Analysis</CardTitle>
          <CardDescription>{report.competitorAnalysis.advantage}</CardDescription>
        </CardHeader>
        <div className="grid gap-4 md:grid-cols-2">
          {report.competitorAnalysis.competitors.map((competitor) => (
            <div key={competitor.name} className="rounded-md border bg-background/25 p-4">
              <h4 className="font-medium">{competitor.name}</h4>
              <p className="mt-2 text-sm text-muted-foreground">Pricing: {competitor.pricing}</p>
              <p className="mt-3 text-sm text-muted-foreground">Strengths: {competitor.strengths.join(", ")}</p>
              <p className="mt-2 text-sm text-muted-foreground">Weaknesses: {competitor.weaknesses.join(", ")}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <SectionList title="Strengths" items={report.swot.strengths} />
        <SectionList title="Weaknesses" items={report.swot.weaknesses} />
        <SectionList title="Opportunities" items={report.swot.opportunities} />
        <SectionList title="Threats" items={report.swot.threats} />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Score Breakdown</CardTitle>
          </CardHeader>
          <ScoreBarChart report={report} />
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Risk Profile</CardTitle>
          </CardHeader>
          <RiskRadar report={report} />
        </Card>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <SectionList title="Technical Risks" items={report.risks.technical} />
        <SectionList title="Market Risks" items={report.risks.market} />
        <SectionList title="Legal Risks" items={report.risks.legal} />
        <SectionList title="Financial Risks" items={report.risks.financial} />
        <SectionList title="Hiring Risks" items={report.risks.hiring} />
        <SectionList title="Top Recommendations" items={report.recommendations} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>MVP Roadmap</CardTitle>
        </CardHeader>
        <div className="grid gap-4 md:grid-cols-4">
          {roadmap.map(([week, items]) => (
            <div key={week} className="rounded-md border bg-background/25 p-4">
              <h4 className="font-medium">{week}</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <SectionList title="Must Have" items={report.featurePriority.mustHave} />
        <SectionList title="Should Have" items={report.featurePriority.shouldHave} />
        <SectionList title="Nice To Have" items={report.featurePriority.niceToHave} />
        <SectionList title="Future Features" items={report.featurePriority.future} />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <TextBlock title="Pricing Suggestions">
          <KeyValueGrid
            items={[
              ["Free", report.pricing.free],
              ["Pro", report.pricing.pro],
              ["Business", report.pricing.business],
              ["Enterprise", report.pricing.enterprise]
            ]}
          />
        </TextBlock>
        <TextBlock title="Tech Stack Recommendation">
          <KeyValueGrid
            items={[
              ["Frontend", report.techStack.frontend],
              ["Backend", report.techStack.backend],
              ["Database", report.techStack.database],
              ["Hosting", report.techStack.hosting],
              ["Authentication", report.techStack.authentication],
              ["Payments", report.techStack.payments],
              ["AI APIs", report.techStack.aiApis]
            ]}
          />
        </TextBlock>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <TextBlock title="Marketing Strategy">
          <KeyValueGrid items={Object.entries(report.marketingStrategy).map(([key, value]) => [key, value])} />
        </TextBlock>
        <TextBlock title="Startup Timeline">
          <KeyValueGrid
            items={[
              ["Month 1", report.timeline.month1],
              ["Month 2", report.timeline.month2],
              ["Month 3", report.timeline.month3],
              ["Month 6", report.timeline.month6],
              ["Year 1", report.timeline.year1]
            ]}
          />
        </TextBlock>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <SectionList title="First 100 Users" items={report.goToMarket.first100} />
        <SectionList title="First 1000 Users" items={report.goToMarket.first1000} />
        <SectionList title="First Paying Customers" items={report.goToMarket.firstPaying} />
      </div>

      <TextBlock title="Final Verdict">
        <p className="text-base text-foreground">{report.finalVerdict}</p>
        <div className="mt-3">
          <MarkdownContent>
            {`**Success probability:** ${report.successProbability.reasoning}

**Investor view:** ${report.investor.reasoning}

**Monetization:** ${report.monetization.reasoning}`}
          </MarkdownContent>
        </div>
      </TextBlock>
    </article>
  );
}
