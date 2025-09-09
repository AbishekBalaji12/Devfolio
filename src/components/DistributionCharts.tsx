import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { PatientData } from '../types/patient';
import { ChartSkeleton } from './LoadingSkeleton';

interface DistributionChartsProps {
  data: PatientData[];
  loading?: boolean;
}

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4'];

export const DistributionCharts: React.FC<DistributionChartsProps> = ({ data, loading }) => {
  const { ageDistribution, sexDistribution, smokingDistribution } = useMemo(() => {
    // Age distribution (grouped into ranges)
    const ageRanges = data.reduce((acc, patient) => {
      const ageGroup = Math.floor(patient.age / 10) * 10;
      const key = `${ageGroup}-${ageGroup + 9}`;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const ageDistribution = Object.entries(ageRanges)
      .map(([range, count]) => ({ range, count }))
      .sort((a, b) => parseInt(a.range) - parseInt(b.range));

    // Sex distribution
    const sexCounts = data.reduce((acc, patient) => {
      acc[patient.sex] = (acc[patient.sex] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const sexDistribution = Object.entries(sexCounts)
      .map(([sex, count]) => ({ sex: sex === 'M' ? 'Male' : 'Female', count }));

    // Smoking status distribution
    const smokingCounts = data.reduce((acc, patient) => {
      acc[patient.smoking_status] = (acc[patient.smoking_status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const smokingDistribution = Object.entries(smokingCounts)
      .map(([status, count]) => ({ status, count }));

    return { ageDistribution, sexDistribution, smokingDistribution };
  }, [data]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <ChartSkeleton />
        <ChartSkeleton />
        <ChartSkeleton />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Age Distribution */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Age Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ageDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sex Distribution */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Sex Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={sexDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ sex, count, percent }) => `${sex}: ${count} (${(percent * 100).toFixed(1)}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {sexDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Smoking Status Distribution */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Smoking Status</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={smokingDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ status, count, percent }) => `${status}: ${count} (${(percent * 100).toFixed(1)}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {smokingDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};