import React from 'react';
import { Users, Activity, TrendingUp, Target } from 'lucide-react';
import { OverviewMetrics } from '../types/patient';
import { LoadingSkeleton } from './LoadingSkeleton';

interface OverviewCardsProps {
  metrics: OverviewMetrics;
  loading?: boolean;
}

export const OverviewCards: React.FC<OverviewCardsProps> = ({ metrics, loading }) => {
  const cards = [
    {
      title: 'Total Patients',
      value: metrics.totalPatients.toLocaleString(),
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Total Visits',
      value: metrics.totalVisits.toLocaleString(),
      icon: Activity,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Deterioration Rate',
      value: `${metrics.deteriorationRate.toFixed(1)}%`,
      icon: TrendingUp,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Average Risk Score',
      value: metrics.averageRiskScore.toFixed(2),
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm border">
            <LoadingSkeleton className="h-4 bg-gray-200 rounded w-1/2 mb-4" />
            <LoadingSkeleton className="h-8 bg-gray-200 rounded w-3/4" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{card.title}</p>
                <p className="text-2xl font-bold text-gray-900">{card.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${card.bgColor}`}>
                <Icon className={`w-6 h-6 ${card.color}`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};