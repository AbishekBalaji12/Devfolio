import { useState, useEffect, useMemo } from 'react';
import Papa from 'papaparse';
import { PatientData, Filters, OverviewMetrics, ModelDiagnostics } from '../types/patient';

export const usePatientData = () => {
  const [data, setData] = useState<PatientData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/chronic_care_with_predictions.csv');
        const csvText = await response.text();
        
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          transform: (value, field) => {
            // Convert numeric fields
            const numericFields = ['day', 'age', 'cholesterol', 'ldl', 'hdl', 'bp_systolic', 
                                 'glucose_level', 'diabetes', 'hypertension', 'adherence_pct',
                                 'deterioration_within_90_days', 'risk_score_model', 'deterioration_prediction'];
            if (numericFields.includes(field)) {
              return parseFloat(value) || 0;
            }
            return value;
          },
          complete: (results) => {
            if (results.errors.length > 0) {
              console.warn('CSV parsing warnings:', results.errors);
            }
            setData(results.data as PatientData[]);
            setLoading(false);
          },
          error: (error) => {
            setError(`Failed to parse CSV: ${error.message}`);
            setLoading(false);
          }
        });
      } catch (err) {
        setError(`Failed to load data: ${err instanceof Error ? err.message : 'Unknown error'}`);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return { data, loading, error };
};

export const useFilteredData = (data: PatientData[], filters: Filters) => {
  return useMemo(() => {
    return data.filter(patient => {
      // Date range filter (day)
      if (patient.day < filters.dateRange[0] || patient.day > filters.dateRange[1]) {
        return false;
      }
      
      // Age range filter
      if (patient.age < filters.ageRange[0] || patient.age > filters.ageRange[1]) {
        return false;
      }
      
      // Sex filter
      if (filters.sex.length > 0 && !filters.sex.includes(patient.sex)) {
        return false;
      }
      
      // Smoking status filter
      if (filters.smokingStatus.length > 0 && !filters.smokingStatus.includes(patient.smoking_status)) {
        return false;
      }
      
      // Risk score range filter
      if (patient.risk_score_model < filters.riskScoreRange[0] || 
          patient.risk_score_model > filters.riskScoreRange[1]) {
        return false;
      }
      
      // Top risk factors filter
      if (filters.topRiskFactors.length > 0 && !filters.topRiskFactors.includes(patient.top_risk_factor)) {
        return false;
      }
      
      return true;
    });
  }, [data, filters]);
};

export const useOverviewMetrics = (data: PatientData[]): OverviewMetrics => {
  return useMemo(() => {
    const totalPatients = new Set(data.map(p => p.patient_id)).size;
    const totalVisits = data.length;
    const deteriorations = data.filter(p => p.deterioration_within_90_days === 1).length;
    const deteriorationRate = totalVisits > 0 ? (deteriorations / totalVisits) * 100 : 0;
    const averageRiskScore = data.length > 0 
      ? data.reduce((sum, p) => sum + p.risk_score_model, 0) / data.length 
      : 0;

    return {
      totalPatients,
      totalVisits,
      deteriorationRate,
      averageRiskScore
    };
  }, [data]);
};

export const useModelDiagnostics = (data: PatientData[]): ModelDiagnostics => {
  return useMemo(() => {
    let truePositives = 0;
    let falsePositives = 0;
    let trueNegatives = 0;
    let falseNegatives = 0;

    data.forEach(patient => {
      const actual = patient.deterioration_within_90_days;
      const predicted = patient.deterioration_prediction;

      if (actual === 1 && predicted === 1) truePositives++;
      else if (actual === 0 && predicted === 1) falsePositives++;
      else if (actual === 0 && predicted === 0) trueNegatives++;
      else if (actual === 1 && predicted === 0) falseNegatives++;
    });

    const precision = truePositives + falsePositives > 0 
      ? truePositives / (truePositives + falsePositives) 
      : 0;
    const recall = truePositives + falseNegatives > 0 
      ? truePositives / (truePositives + falseNegatives) 
      : 0;
    const accuracy = data.length > 0 
      ? (truePositives + trueNegatives) / data.length 
      : 0;
    const f1Score = precision + recall > 0 
      ? 2 * (precision * recall) / (precision + recall) 
      : 0;

    return {
      truePositives,
      falsePositives,
      trueNegatives,
      falseNegatives,
      precision,
      recall,
      accuracy,
      f1Score
    };
  }, [data]);
};