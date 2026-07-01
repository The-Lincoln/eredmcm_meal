export interface Indicator {
  id: string;
  result_code: string; // Global, Specific, R1, R2, R3, R4, R5
  activity_code: string;
  indicator_number: number;
  indicator_name: string;
  means_of_verification: string;
  baseline: string;
  data_source: string;
  total_target_3yr: string;
  year2_expect: string;
  actual_number: string;
  actual_pct: number; // percentage value e.g. 60 or 100
  progress_assessment: string;
  variance: string;
  variance_justification: string;
}

export interface LogframeEntry {
  id: string;
  level: string; // 'Global objective', 'Specific objective', 'Result 1', etc.
  logic: string;
  ovi: string;
  sources: string;
  risks: string;
}

export interface ActivityBudget {
  id: string;
  result_code: string; // R1, R2, R3, R4, R5
  activity_name: string;
  sources: string;
  budget_eur: number;
  outcome: string;
}

export interface AiEvaluationReport {
  executiveSummary: string;
  resultProgressAnalysis: {
    resultCode: string;
    status: string;
    narrative: string;
  }[];
  swotAnalysis: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  riskAssessment: {
    risk: string;
    impact: string;
    mitigationStrategy: string;
  }[];
  keyRecommendations: string[];
}
