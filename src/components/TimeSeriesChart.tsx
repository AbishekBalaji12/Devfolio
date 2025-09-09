import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PatientData } from '../types/patient';
import { ChartSkeleton } from './LoadingSkeleton';

interface TimeSeriesChartProps {
  data: PatientData[];
  loading?: boolean;
}

export const TimeSeriesChart: React.FC<TimeSeriesChartProps> = ({ data, loading }) => {
  const chartData = useMemo(() => {
    // Group data by day and calculate metrics
    const dayGroups = data.reduce((acc, patient) => {
      const day = patient.day;
      if (!acc[day]) {
        acc[day] = {
          day,
          totalPatients: new Set(),
          deteriorations: 0,
          totalVisits: 0
        };
      }
      
      acc[day].totalPatients.add(patient.patient_id);
      acc[day].totalVisits++;
      if (patient.deterioration_within_90_days === 1) {
        acc[day].deteriorations++;
      }
      
      return acc;
    }, {} as Record<number, any>);

    // Convert to array and calculate rates
    return Object.values(dayGroups)
      .map((group: any) => ({
        day: group.day,
        totalPatients: group.totalPatients.size,
        deteriorations: group.deteriorations,
        deteriorationRate: group.totalVisits > 0 ? (group.deteriorations / group.totalVisits) * 100 : 0
      }))
      .sort((a, b) => a.day - b.day);
  }, [data]);

  if (loading) {
    return <ChartSkeleton />;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Time Series Analysis</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="day" 
              label={{ value: 'Day', position: 'insideBottom', offset: -5 }}
            />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip 
              formatter={(value, name) => [
                typeof value === 'number' ? value.toFixed(name === 'deteriorationRate' ? 1 : 0) : value,
                name === 'deteriorationRate' ? 'Deterioration Rate (%)' : 
                name === 'totalPatients' ? 'Total Patients' : 'Deteriorations'
              ]}
              labelFormatter={(day) => `Day ${day}`}
            />
            <Legend />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="totalPatients" 
              stroke="#3b82f6" 
              strokeWidth={2}
              name="Total Patients"
              dot={{ r: 3 }}
            />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="deteriorations" 
              stroke="#ef4444" 
              strokeWidth={2}
              name="Deteriorations"
              dot={{ r: 3 }}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="deteriorationRate" 
              stroke="#f59e0b" 
              strokeWidth={2}
              name="Deterioration Rate (%)"
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};