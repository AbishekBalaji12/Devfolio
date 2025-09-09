import React, { useState, useMemo } from 'react';
import { Activity } from 'lucide-react';
import { usePatientData, useFilteredData, useOverviewMetrics, useModelDiagnostics } from './hooks/usePatientData';
import { Filters } from './types/patient';
import { OverviewCards } from './components/OverviewCards';
import { TimeSeriesChart } from './components/TimeSeriesChart';
import { DistributionCharts } from './components/DistributionCharts';
import { TopRiskFactorsChart } from './components/TopRiskFactorsChart';
import { PatientTable } from './components/PatientTable';
import { ModelDiagnostics } from './components/ModelDiagnostics';
import { FilterPanel } from './components/FilterPanel';
import { ErrorState } from './components/ErrorState';

function App() {
  const { data, loading, error } = usePatientData();
  const [filtersOpen, setFiltersOpen] = useState(false);
  
  // Initialize filters with data ranges
  const initialFilters: Filters = useMemo(() => {
    if (data.length === 0) {
      return {
        dateRange: [0, 100],
        ageRange: [0, 100],
        sex: [],
        smokingStatus: [],
        riskScoreRange: [0, 1],
        topRiskFactors: []
      };
    }

    return {
      dateRange: [Math.min(...data.map(p => p.day)), Math.max(...data.map(p => p.day))],
      ageRange: [Math.min(...data.map(p => p.age)), Math.max(...data.map(p => p.age))],
      sex: [],
      smokingStatus: [],
      riskScoreRange: [Math.min(...data.map(p => p.risk_score_model)), Math.max(...data.map(p => p.risk_score_model))],
      topRiskFactors: []
    };
  }, [data]);

  const [filters, setFilters] = useState<Filters>(initialFilters);

  // Update filters when data loads
  React.useEffect(() => {
    if (data.length > 0) {
      setFilters(initialFilters);
    }
  }, [initialFilters]);

  const filteredData = useFilteredData(data, filters);
  const overviewMetrics = useOverviewMetrics(filteredData);
  const modelDiagnostics = useModelDiagnostics(filteredData);

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <ErrorState message={error} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Activity className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Chronic Care Analytics</h1>
                <p className="text-sm text-gray-600">Patient deterioration monitoring and risk assessment</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              {loading ? 'Loading...' : `${filteredData.length} records displayed`}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Cards */}
        <OverviewCards metrics={overviewMetrics} loading={loading} />

        {/* Charts Grid */}
        <div className="space-y-8">
          {/* Time Series */}
          <TimeSeriesChart data={filteredData} loading={loading} />

          {/* Distribution Charts */}
          <DistributionCharts data={filteredData} loading={loading} />

          {/* Top Risk Factors */}
          <TopRiskFactorsChart data={filteredData} loading={loading} />

          {/* Model Diagnostics */}
          <ModelDiagnostics diagnostics={modelDiagnostics} loading={loading} />

          {/* Patient Table */}
          <PatientTable data={filteredData} loading={loading} />
        </div>
      </main>

      {/* Filter Panel */}
      <FilterPanel
        filters={filters}
        onFiltersChange={setFilters}
        data={data}
        isOpen={filtersOpen}
        onToggle={() => setFiltersOpen(!filtersOpen)}
      />

      {/* Overlay for mobile filter panel */}
      {filtersOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setFiltersOpen(false)}
        />
      )}
    </div>
  );
}

export default App;