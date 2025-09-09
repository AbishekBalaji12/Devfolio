import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { PatientData } from '../types/patient';
import { ChartSkeleton } from './LoadingSkeleton';

interface TopRiskFactorsChartProps {
  data: PatientData[];
  loading?: boolean;
}

export const TopRiskFactorsChart: React.FC<TopRiskFactorsChartProps> = ({
  data,
  loading,
}) => {
  const chartData = useMemo(() => {
    const riskFactorCounts = data.reduce((acc, patient) => {
      const factor = patient.top_risk_factor;
      if (factor) {
        acc[factor] = (acc[factor] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(riskFactorCounts)
      .map(([factor, count]) => ({ factor, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
  }, [data]);

  if (loading) {
    return <ChartSkeleton />;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Top 10 Risk Factors
      </h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ bottom: 40 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              type="category"
              dataKey="factor"
              tick={{ fontSize: 12 }}
              interval={0}
              angle={-30}
              textAnchor="end"
              height={60}
            />
            <YAxis type="number" />
            <Tooltip />
            <Bar dataKey="count" fill="#8b5cf6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
