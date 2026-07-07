export type StartupInput = {
  startupName: string;
  pitch: string;
  problem: string;
  targetCustomers: string;
  solution: string;
  country: string;
  industry: string;
  revenueModel: string;
  website?: string;
  competitors?: string;
  mode: "founder" | "investor" | "developer";
  model: string;
};

export type ScoreExplanation = {
  score: number;
  reasoning: string;
};

export type StartupReport = {
  id: string;
  startupName: string;
  createdAt: string;
  mode: StartupInput["mode"];
  input: StartupInput;
  overallScore: number;
  marketOpportunity: {
    tam: string;
    sam: string;
    som: string;
    growth: string;
    futureTrends: string[];
  };
  problemValidation: {
    painLevel: string;
    affectedUsers: string;
    currentSolutions: string[];
  };
  customerPersona: {
    primaryUsers: string;
    age: string;
    occupation: string;
    painPoints: string[];
    buyingBehavior: string;
  };
  competitorAnalysis: {
    competitors: Array<{
      name: string;
      strengths: string[];
      weaknesses: string[];
      pricing: string;
    }>;
    advantage: string;
    marketGaps: string[];
  };
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  businessModel: {
    revenueStreams: string[];
    subscriptions: string;
    freemium: string;
    enterprise: string;
    marketplace: string;
    ads: string;
    licensing: string;
  };
  monetization: ScoreExplanation;
  investor: ScoreExplanation & { interest: string };
  risks: {
    technical: string[];
    market: string[];
    legal: string[];
    financial: string[];
    hiring: string[];
  };
  recommendations: string[];
  mvpRoadmap: Record<"week1" | "week2" | "week3" | "week4", string[]>;
  featurePriority: {
    mustHave: string[];
    shouldHave: string[];
    niceToHave: string[];
    future: string[];
  };
  pricing: {
    free: string;
    pro: string;
    business: string;
    enterprise: string;
  };
  marketingStrategy: Record<
    "seo" | "socialMedia" | "reddit" | "linkedin" | "youtube" | "coldEmail" | "communities" | "launchPlatforms",
    string
  >;
  goToMarket: {
    first100: string[];
    first1000: string[];
    firstPaying: string[];
  };
  techStack: {
    frontend: string;
    backend: string;
    database: string;
    hosting: string;
    authentication: string;
    payments: string;
    aiApis: string;
  };
  timeline: {
    month1: string;
    month2: string;
    month3: string;
    month6: string;
    year1: string;
  };
  successProbability: ScoreExplanation;
  finalVerdict: "Excellent Idea" | "Good Idea" | "Needs Improvement" | "High Risk" | "Not Recommended";
};
