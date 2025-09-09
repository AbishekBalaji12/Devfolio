import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Download } from 'lucide-react';
import { PatientData } from '../types/patient';
import { LoadingSkeleton } from './LoadingSkeleton';

interface PatientTableProps {
  data: PatientData[];
  loading?: boolean;
}

type SortField = keyof PatientData;
type SortDirection = 'asc' | 'desc';

export const PatientTable: React.FC<PatientTableProps> = ({ data, loading }) => {
  const [sortField, setSortField] = useState<SortField>('patient_id');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  const sortedData = useMemo(() => {
    return [...data].sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortDirection === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
      }
      
      return 0;
    });
  }, [data, sortField, sortDirection]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedData, currentPage]);

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  const exportToCSV = () => {
    const headers = [
      'patient_id', 'day', 'age', 'sex', 'cholesterol', 'ldl', 'hdl', 
      'bp_systolic', 'glucose_level', 'diabetes', 'hypertension', 
      'adherence_pct', 'smoking_status', 'deterioration_within_90_days', 
      'risk_score_model', 'deterioration_prediction', 'top_risk_factor'
    ];
    
    const csvContent = [
      headers.join(','),
      ...sortedData.map(row => 
        headers.map(header => {
          const value = row[header as keyof PatientData];
          return typeof value === 'string' && value.includes(',') 
            ? `"${value}"` 
            : value;
        }).join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'patient_data.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const SortIcon: React.FC<{ field: SortField }> = ({ field }) => {
    if (field !== sortField) return null;
    return sortDirection === 'asc' 
      ? <ChevronUp className="w-4 h-4" />
      : <ChevronDown className="w-4 h-4" />;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6">
          <LoadingSkeleton className="h-6 bg-gray-200 rounded w-1/4 mb-4" />
          <LoadingSkeleton rows={10} className="h-12 bg-gray-100 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-900">Patient Data Table</h3>
          <button
            onClick={exportToCSV}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {[
                { key: 'patient_id', label: 'Patient ID' },
                { key: 'day', label: 'Day' },
                { key: 'age', label: 'Age' },
                { key: 'sex', label: 'Sex' },
                { key: 'cholesterol', label: 'Cholesterol' },
                { key: 'ldl', label: 'LDL' },
                { key: 'hdl', label: 'HDL' },
                { key: 'bp_systolic', label: 'BP Systolic' },
                { key: 'glucose_level', label: 'Glucose' },
                { key: 'diabetes', label: 'Diabetes' },
                { key: 'hypertension', label: 'Hypertension' },
                { key: 'adherence_pct', label: 'Adherence %' },
                { key: 'smoking_status', label: 'Smoking' },
                { key: 'deterioration_within_90_days', label: 'Deterioration' },
                { key: 'risk_score_model', label: 'Risk Score' },
                { key: 'deterioration_prediction', label: 'Prediction' },
                { key: 'top_risk_factor', label: 'Top Risk Factor' }
              ].map(({ key, label }) => (
                <th
                  key={key}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort(key as SortField)}
                >
                  <div className="flex items-center space-x-1">
                    <span>{label}</span>
                    <SortIcon field={key as SortField} />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.map((patient, index) => (
              <tr key={`${patient.patient_id}-${patient.day}-${index}`} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.patient_id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.day}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.age}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.sex}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.cholesterol}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.ldl}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.hdl}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.bp_systolic}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.glucose_level}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <span className={`px-2 py-1 text-xs rounded-full ${patient.diabetes ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                    {patient.diabetes ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <span className={`px-2 py-1 text-xs rounded-full ${patient.hypertension ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                    {patient.hypertension ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.adherence_pct}%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.smoking_status}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <span className={`px-2 py-1 text-xs rounded-full ${patient.deterioration_within_90_days ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                    {patient.deterioration_within_90_days ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.risk_score_model.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <span className={`px-2 py-1 text-xs rounded-full ${patient.deterioration_prediction ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                    {patient.deterioration_prediction ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 max-w-xs truncate" title={patient.top_risk_factor}>
                  {patient.top_risk_factor}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
        <div className="text-sm text-gray-700">
          Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, sortedData.length)} of {sortedData.length} results
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 text-sm border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span className="px-3 py-1 text-sm">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 text-sm border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};