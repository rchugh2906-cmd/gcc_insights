export interface GccKpi {
  id: string;
  title: string;
  value: string;
  numericValue: number;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  target?: string;
  progressPercent?: number;
  color: 'blue' | 'emerald' | 'indigo' | 'amber' | 'violet';
  confidence: number;
  lastUpdated: string;
  primarySources: string[];
  description: string;
  executiveInsight: string;
  futurePrediction: string;
  recommendation: string;
  historicalData: { year: string; value: number; secondaryValue?: number; label?: string }[];
}

export interface CityGccData {
  id: string;
  city: string;
  state: string;
  sharePercent: number;
  gccCount: number;
  employees: number;
  employeeFormatted: string;
  growthRate: number;
  aiTalentPool: number;
  topSectors: string[];
  prominentGccs: string[];
  costAdvantageIndex: number; // relative score out of 100
  tier: 'Tier-1' | 'Tier-2';
  sources: string[];
}

export interface CompanyGccProfile {
  id: string;
  name: string;
  parentCompany: string;
  logoText: string;
  logoBg: string;
  hq: string;
  indiaPresenceYear: number;
  totalGccEmployeesIndia: number;
  indiaLocations: {
    city: string;
    state: string;
    headcount: number;
    functions: string[];
    isPrimaryHub: boolean;
  }[];
  industry: 'Technology' | 'BFSI' | 'Retail & CPG' | 'Healthcare & Pharma' | 'Automotive & Industrial' | 'Consulting & Services';
  functions: string[];
  workforceStats: {
    engineeringPercent: number;
    aiMlPercent: number;
    operationsPercent: number;
    experienceDistribution: {
      junior: number; // 0-3 yrs %
      mid: number;    // 4-8 yrs %
      senior: number; // 9+ yrs %
    };
    attritionRate: number;
  };
  hiringIntelligence: {
    activeOpenings: number;
    hiringGrowthYoY: number;
    topHiringRoles: string[];
    topInDemandSkills: string[];
    remotePolicy: string;
    hiringLocations: string[];
    averageSalaryRangeLpa: {
      entry: string;
      mid: string;
      lead: string;
    };
  };
  departmentHiringPipelines?: DepartmentHiringPipeline[];
  skillsAndTech: {
    category: string;
    skills: string[];
    adoptionLevel: 'Pioneering' | 'Advanced' | 'Maturing' | 'Early';
  }[];
  aiAdoption: {
    aiMaturityScore: number; // out of 100
    genAiInitiatives: string[];
    internalAiTools: string[];
    aiTalentCount: number;
    aiFocusAreas: string[];
  };
  expansionAndInvestment: {
    capexCommittedMlnUsd: number;
    timeline: {
      year: number;
      title: string;
      description: string;
      location: string;
    }[];
    upcomingHubs: string[];
  };
  latestIntelligence: {
    title: string;
    date: string;
    category: 'Expansion' | 'Hiring' | 'AI Initiative' | 'Leadership';
    summary: string;
    source: string;
    sourceUrl?: string;
  }[];
  provenance: {
    sources: string[];
    lastVerified: string;
    confidenceScore: number;
  };
}

export interface HiringStage {
  stageNumber: number;
  stageName: string;
  format: string;
  duration: string;
  focusAreas: string[];
  description: string;
}

export interface EvaluationCriterion {
  criterion: string;
  weightPercent: number;
  description: string;
}

export interface DepartmentHiringPipeline {
  departmentId: string;
  departmentName: string;
  iconName: string;
  headcountSharePercent: number;
  activeOpenings: number;
  timeToHireDays: number;
  hiringDifficulty: 'High' | 'Very High' | 'Moderate';
  priorityRoles: string[];
  stages: HiringStage[];
  evaluationRubric: EvaluationCriterion[];
  sampleInterviewQuestions: string[];
  compensationBandsLpa: {
    junior: string;
    mid: string;
    senior: string;
    leadOrPrincipal: string;
  };
}

export interface AiWorkflowStep {
  id: string;
  name: string;
  stage: 'collect' | 'clean' | 'validate' | 'ai_analysis' | 'insights';
  status: 'completed' | 'in_progress' | 'pending' | 'failed';
  progress: number;
  recordsProcessed: number;
  totalRecords: number;
  durationMs: number;
  lastExecution: string;
  details: string;
  sourceFeeds: string[];
}

export interface ExecutiveInsight {
  id: string;
  title: string;
  category: 'Market Shift' | 'Talent Dynamic' | 'AI Acceleration' | 'Tier-2 Expansion' | 'Regulatory';
  impact: 'High' | 'Medium' | 'Critical';
  summary: string;
  detailedAnalysis: string;
  strategicTakeaways: string[];
  affectedCities: string[];
  affectedSectors: string[];
  confidence: number;
  date: string;
  sources: string[];
}

export interface CopilotMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedFollowUps?: string[];
  dataCitations?: {
    entity: string;
    metric: string;
    value: string;
    source: string;
  }[];
  isAiGenerating?: boolean;
}

export interface GccNewsItem {
  id: string;
  title: string;
  summary: string;
  company: string;
  category: 'GCC Expansion' | 'Hiring' | 'AI' | 'Investment' | 'Technology' | 'New Centers' | 'Real Estate';
  city: string;
  date: string;
  source: string;
  sourceUrl?: string;
  isVerified: boolean;
  impactTag?: string;
}

export interface SkillDemandItem {
  id: string;
  name: string;
  category: 'AI & GenAI' | 'Cloud & Distributed Systems' | 'Data & Analytics' | 'Cybersecurity' | 'Core Engineering' | 'Hardware & Embedded';
  demandScore: number; // 0 - 100
  yoyGrowthPercent: number;
  openPositionsTracked: number;
  topHiringCompanies: string[];
  topCities: string[];
  salaryPremiumPercent: number;
  sampleRoles: string[];
  relatedTechnologies: string[];
}

export interface GccDirectoryItem {
  id: string;
  companyName: string;
  gccCenterName: string;
  parentHqCountry: string;
  city: string;
  state: string;
  tier: 'Tier-1' | 'Tier-2';
  industry: 'Technology' | 'BFSI' | 'Retail & CPG' | 'Healthcare & Pharma' | 'Automotive & Industrial' | 'Telecom & Media' | 'Semiconductors' | 'Consulting & Services' | 'Energy & Utilities';
  primaryFunctions: string[];
  headcountRange: '10,000+' | '5,000-10,000' | '2,500-5,000' | '1,000-2,500' | '500-1,000' | '<500';
  exactOrEstimatedEmployees: number;
  establishedYear: number;
  aiAdoptionLevel: 'Pioneering (GenAI in Prod)' | 'Advanced CoE' | 'Maturing' | 'Early Stage';
  aiMaturityScore: number; // 0-100
  isHiring: boolean;
  activeJobOpenings: number;
  primaryTechStack: string[];
  officeLocations: string[];
  source: string;
  lastVerified: string;
  verificationStatus: 'Verified Official' | 'Industry Benchmark';
}

export interface GccDirectoryResponse {
  records: GccDirectoryItem[];
  pagination: {
    page: number;
    limit: number;
    totalRecords: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  aggregateStats: {
    totalEcosystemCount: number; // 2117
    totalActiveDirectoryRecords: number;
    totalEmployeesTracked: number;
    cityDistribution: { city: string; count: number }[];
    industryDistribution: { industry: string; count: number }[];
    functionDistribution: { function: string; count: number }[];
    aiAdoptionDistribution: { level: string; count: number }[];
    sourceAttribution: string;
  };
}

export interface GccLocation {
  id: string;
  company: string;
  gccName: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  employees: number;
  gccCount: number;
  industry: string;
  tier: 'Tier-1' | 'Tier-2';
  functions: string[];
  aiTalent: number;
  lastVerified: string;
  confidence: number;
  companyId: string;
}

export interface DashboardResponse {
  summary: {
    title: string;
    reportingPeriod: string;
    totalGccs: number;
    totalEmployees: string;
    marketSizeUsd: string;
    cagrPercent: number;
    activeHiringGccs: number;
    newGccs2024: number;
    aiAdoptionAverage: number;
    officeLeasingSharePercent?: number;
    annualLeasingMsf?: string;
  };
  kpis: GccKpi[];
  growthTrend: {
    year: string;
    revenueBnUsd: number;
    talentK: number;
    gccCount: number;
  }[];
  cities: CityGccData[];
  workflow: {
    status: 'Operational' | 'Syncing' | 'Degraded';
    healthScore: number;
    totalSteps: number;
    completedSteps: number;
    lastUpdated: string;
    recommendation: string;
    steps: AiWorkflowStep[];
  };
  insights: ExecutiveInsight[];
  realEstateIntelligence?: {
    gradeADemandShare: string;
    h1LeasingVolume: string;
    projectedAnnualLeasing: string;
    topLeasingHubs: { city: string; sharePercent: number; volumeMsf: string }[];
    sectorDemandBreakdown: { sector: string; percent: number }[];
    flexSpaceAdoption: { yoyGrowth: string; flexVolumeMsf: string; keyDriver: string };
    source: string;
  };
}
