export interface PatientData {
  patient_id: string;
  day: number;
  age: number;
  sex: 'M' | 'F';
  cholesterol: number;
  ldl: number;
  hdl: number;
  bp_systolic: number;
  glucose_level: number;
  diabetes: 0 | 1;
  hypertension: 0 | 1;
  adherence_pct: number;
  smoking_status: 'Never' | 'Former' | 'Current';
  deterioration_within_90_days: 0 | 1;
  risk_score_model: number;
  deterioration_prediction: 0 | 1;
  top_risk_factor: string;
}

export interface OverviewMetrics {
  totalPatients: number;
  totalVisits: number;
  deteriorationRate: number;
  averageRiskScore: number;
}

export interface Filters {
  dateRange: [number, number];
  ageRange: [number, number];
  sex: string[];
  smokingStatus: string[];
  riskScoreRange: [number, number];
  topRiskFactors: string[];
}

export interface ModelDiagnostics {
  truePositives: number;
  falsePositives: number;
  trueNegatives: number;
  falseNegatives: number;
  precision: number;
  recall: number;
  accuracy: number;
  f1Score: number;
}