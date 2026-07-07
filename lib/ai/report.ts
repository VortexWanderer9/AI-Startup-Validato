import Groq from "groq-sdk";
import { v4 as uuid } from "uuid";
import { clampScore } from "@/lib/utils";
import type { StartupInput, StartupReport } from "@/lib/types";

const verdicts = ["Excellent Idea", "Good Idea", "Needs Improvement", "High Risk", "Not Recommended"] as const;

export function getGroqClient() {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY is not configured.");
  }

  return new Groq({ apiKey });
}

export function buildReportPrompt(input: StartupInput) {
  return `
You are StartupSense AI, a rigorous startup analyst trained to think like a YC partner, seed investor, product strategist, and technical operator.

Return only valid JSON. Do not wrap it in markdown. Do not add prose outside JSON.

Analyze this startup:
${JSON.stringify(input, null, 2)}

Use this exact TypeScript-compatible shape:
{
  "startupName": string,
  "overallScore": number,
  "marketOpportunity": { "tam": string, "sam": string, "som": string, "growth": string, "futureTrends": string[] },
  "problemValidation": { "painLevel": string, "affectedUsers": string, "currentSolutions": string[] },
  "customerPersona": { "primaryUsers": string, "age": string, "occupation": string, "painPoints": string[], "buyingBehavior": string },
  "competitorAnalysis": {
    "competitors": [{ "name": string, "strengths": string[], "weaknesses": string[], "pricing": string }],
    "advantage": string,
    "marketGaps": string[]
  },
  "swot": { "strengths": string[], "weaknesses": string[], "opportunities": string[], "threats": string[] },
  "businessModel": {
    "revenueStreams": string[],
    "subscriptions": string,
    "freemium": string,
    "enterprise": string,
    "marketplace": string,
    "ads": string,
    "licensing": string
  },
  "monetization": { "score": number, "reasoning": string },
  "investor": { "score": number, "reasoning": string, "interest": string },
  "risks": { "technical": string[], "market": string[], "legal": string[], "financial": string[], "hiring": string[] },
  "recommendations": string[],
  "mvpRoadmap": { "week1": string[], "week2": string[], "week3": string[], "week4": string[] },
  "featurePriority": { "mustHave": string[], "shouldHave": string[], "niceToHave": string[], "future": string[] },
  "pricing": { "free": string, "pro": string, "business": string, "enterprise": string },
  "marketingStrategy": {
    "seo": string,
    "socialMedia": string,
    "reddit": string,
    "linkedin": string,
    "youtube": string,
    "coldEmail": string,
    "communities": string,
    "launchPlatforms": string
  },
  "goToMarket": { "first100": string[], "first1000": string[], "firstPaying": string[] },
  "techStack": {
    "frontend": string,
    "backend": string,
    "database": string,
    "hosting": string,
    "authentication": string,
    "payments": string,
    "aiApis": string
  },
  "timeline": { "month1": string, "month2": string, "month3": string, "month6": string, "year1": string },
  "successProbability": { "score": number, "reasoning": string },
  "finalVerdict": "Excellent Idea" | "Good Idea" | "Needs Improvement" | "High Risk" | "Not Recommended"
}

Requirements:
- Give specific, professional, investor-grade insights.
- Include exactly 10 recommendations.
- Include 3-5 items in each major list.
- Scores must be 0-100 and should be critical, not inflated.
- If competitors are unknown, infer likely alternatives and label them as alternatives by name.
- Base market sizing on credible directional assumptions and state uncertainty in the wording.
`;
}

function parseJsonReport(raw: string) {
  const trimmed = raw.trim().replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```$/i, "");
  return JSON.parse(trimmed) as Omit<StartupReport, "id" | "createdAt" | "input" | "mode">;
}

function normalizeReport(input: StartupInput, parsed: Omit<StartupReport, "id" | "createdAt" | "input" | "mode">): StartupReport {
  const finalVerdict = verdicts.includes(parsed.finalVerdict) ? parsed.finalVerdict : "Needs Improvement";

  return {
    ...parsed,
    id: uuid(),
    createdAt: new Date().toISOString(),
    startupName: parsed.startupName || input.startupName,
    input,
    mode: input.mode,
    overallScore: clampScore(parsed.overallScore),
    monetization: { ...parsed.monetization, score: clampScore(parsed.monetization.score) },
    investor: { ...parsed.investor, score: clampScore(parsed.investor.score) },
    successProbability: {
      ...parsed.successProbability,
      score: clampScore(parsed.successProbability.score)
    },
    finalVerdict
  };
}

export async function generateStartupReport(input: StartupInput) {
  const groq = getGroqClient();

  const completion = await groq.chat.completions.create({
    model: input.model,
    temperature: 0.35,
    max_tokens: 6500,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: "You are a precise startup analyst. You only return complete valid JSON."
      },
      {
        role: "user",
        content: buildReportPrompt(input)
      }
    ]
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error("Groq returned an empty analysis.");
  }

  return normalizeReport(input, parseJsonReport(content));
}
