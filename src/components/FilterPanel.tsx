import React from 'react';
import { Filter, X } from 'lucide-react';
import { Filters, PatientData } from '../types/patient';

interface FilterPanelProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  data: PatientData[];
  isOpen: boolean;
  onToggle: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ 
  filters, 
  onFiltersChange, 
  data, 
  isOpen, 
  onToggle 
}) => {
  // Get unique values for dropdowns
  const uniqueRiskFactors = Array.from(new Set(data.map(p => p.top_risk_factor))).filter(Boolean);
  const smokingStatuses = ['Never', 'Former', 'Current'];
  const sexOptions = ['M', 'F'];

  // Get data ranges
  const dayRange = data.length > 0 ? [
    Math.min(...data.map(p => p.day)),
    Math.max(...data.map(p => p.day))
  ] : [0, 100];

  const ageRange = data.length > 0 ? [
    Math.min(...data.map(p => p.age)),
    Math.max(...data.map(p => p.age))
  ] : [0, 100];

  const riskScoreRange = data.length > 0 ? [
    Math.min(...data.map(p => p.risk_score_model)),
    Math.max(...data.map(p => p.risk_score_model))
  ] : [0, 1];

  const handleFilterChange = (key: keyof Filters, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const resetFilters = () => {
    onFiltersChange({
      dateRange: dayRange as [number, number],
      ageRange: ageRange as [number, number],
      sex: [],
      smokingStatus: [],
      riskScoreRange: riskScoreRange as [number, number],
      topRiskFactors: []
    });
  };

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed top-4 right-4 z-50 bg-blue-600 text-white p-3 rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
      >
        <Filter className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-80 bg-white shadow-xl border-l border-gray-200 overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
          <button
            onClick={onToggle}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Date Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Day Range: {filters.dateRange[0]} - {filters.dateRange[1]}
            </label>
            <div className="space-y-2">
              <input
                type="range"
                min={dayRange[0]}
                max={dayRange[1]}
                value={filters.dateRange[0]}
                onChange={(e) => handleFilterChange('dateRange', [parseInt(e.target.value), filters.dateRange[1]])}
                className="w-full"
              />
              <input
                type="range"
                min={dayRange[0]}
                max={dayRange[1]}
                value={filters.dateRange[1]}
                onChange={(e) => handleFilterChange('dateRange', [filters.dateRange[0], parseInt(e.target.value)])}
                className="w-full"
              />
            </div>
          </div>

          {/* Age Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Age Range: {filters.ageRange[0]} - {filters.ageRange[1]}
            </label>
            <div className="space-y-2">
              <input
                type="range"
                min={ageRange[0]}
                max={ageRange[1]}
                value={filters.ageRange[0]}
                onChange={(e) => handleFilterChange('ageRange', [parseInt(e.target.value), filters.ageRange[1]])}
                className="w-full"
              />
              <input
                type="range"
                min={ageRange[0]}
                max={ageRange[1]}
                value={filters.ageRange[1]}
                onChange={(e) => handleFilterChange('ageRange', [filters.ageRange[0], parseInt(e.target.value)])}
                className="w-full"
              />
            </div>
          </div>

          {/* Sex Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sex</label>
            <div className="space-y-2">
              {sexOptions.map(sex => (
                <label key={sex} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.sex.includes(sex)}
                    onChange={(e) => {
                      const newSex = e.target.checked
                        ? [...filters.sex, sex]
                        : filters.sex.filter(s => s !== sex);
                      handleFilterChange('sex', newSex);
                    }}
                    className="mr-2"
                  />
                  <span className="text-sm">{sex === 'M' ? 'Male' : 'Female'}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Smoking Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Smoking Status</label>
            <div className="space-y-2">
              {smokingStatuses.map(status => (
                <label key={status} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.smokingStatus.includes(status)}
                    onChange={(e) => {
                      const newStatus = e.target.checked
                        ? [...filters.smokingStatus, status]
                        : filters.smokingStatus.filter(s => s !== status);
                      handleFilterChange('smokingStatus', newStatus);
                    }}
                    className="mr-2"
                  />
                  <span className="text-sm">{status}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Risk Score Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Risk Score Range: {filters.riskScoreRange[0].toFixed(2)} - {filters.riskScoreRange[1].toFixed(2)}
            </label>
            <div className="space-y-2">
              <input
                type="range"
                min={riskScoreRange[0]}
                max={riskScoreRange[1]}
                step="0.01"
                value={filters.riskScoreRange[0]}
                onChange={(e) => handleFilterChange('riskScoreRange', [parseFloat(e.target.value), filters.riskScoreRange[1]])}
                className="w-full"
              />
              <input
                type="range"
                min={riskScoreRange[0]}
                max={riskScoreRange[1]}
                step="0.01"
                value={filters.riskScoreRange[1]}
                onChange={(e) => handleFilterChange('riskScoreRange', [filters.riskScoreRange[0], parseFloat(e.target.value)])}
                className="w-full"
              />
            </div>
          </div>

          {/* Top Risk Factors */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Top Risk Factors ({filters.topRiskFactors.length} selected)
            </label>
            <div className="max-h-40 overflow-y-auto border border-gray-200 rounded-lg p-2 space-y-1">
              {uniqueRiskFactors.map(factor => (
                <label key={factor} className="flex items-center text-sm">
                  <input
                    type="checkbox"
                    checked={filters.topRiskFactors.includes(factor)}
                    onChange={(e) => {
                      const newFactors = e.target.checked
                        ? [...filters.topRiskFactors, factor]
                        : filters.topRiskFactors.filter(f => f !== factor);
                      handleFilterChange('topRiskFactors', newFactors);
                    }}
                    className="mr-2"
                  />
                  <span className="truncate">{factor}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Reset Button */}
          <button
            onClick={resetFilters}
            className="w-full px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      </div>
    </div>
  );
};