export interface LegalCase {
  id?: number;
  caseNumber: string;
  title: string;
  caseType: string;
  jurisdiction: string;
  court: string;
  filingDate: string;
  description: string;
  plaintiff: string;
  defendant: string;
  judge?: string;
  lawyer?: string;
  facts: string;
  legalIssues: string[];
  precedents: string[];
  estimatedDuration?: number;
  complexity?: 'low' | 'medium' | 'high';
  prediction?: PredictionResult;
  createdAt?: string;
  updatedAt?: string;
}

export interface PredictionResult {
  outcome: 'plaintiff_wins' | 'defendant_wins' | 'settlement' | 'dismissed';
  confidence: number;
  probability: {
    plaintiff_wins: number;
    defendant_wins: number;
    settlement: number;
    dismissed: number;
  };
  factors: {
    name: string;
    impact: number;
    description: string;
  }[];
  estimatedDuration: number;
  riskLevel: 'low' | 'medium' | 'high';
  recommendations: string[];
  similarCases: {
    caseNumber: string;
    similarity: number;
    outcome: string;
  }[];
}

export interface CaseStats {
  totalCases: number;
  byOutcome: {
    plaintiff_wins: number;
    defendant_wins: number;
    settlement: number;
    dismissed: number;
  };
  byType: Record<string, number>;
  byJurisdiction: Record<string, number>;
  averageConfidence: number;
  accuracyRate: number;
}
