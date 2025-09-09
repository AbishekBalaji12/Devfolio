import React from 'react';
import { ModelDiagnostics as ModelDiagnosticsType } from '../types/patient';
import { LoadingSkeleton } from './LoadingSkeleton';

interface ModelDiagnosticsProps {
  diagnostics: ModelDiagnosticsType;
  loading?: boolean;
}

export const ModelDiagnostics: React.FC<ModelDiagnosticsProps> = ({ diagnostics, loading }) => {
  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <LoadingSkeleton className="h-6 bg-gray-200 rounded w-1/3 mb-6" />
        <div className="grid grid-cols-2 gap-6">
          <LoadingSkeleton className="h-32 bg-gray-200 rounded" />
          <LoadingSkeleton className="h-32 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  const confusionMatrix = [
    [diagnostics.trueNegatives, diagnostics.falsePositives],
    [diagnostics.falseNegatives, diagnostics.truePositives]
  ];

  const metrics = [
    { label: 'Precision', value: diagnostics.precision, format: 'percentage' },
    { label: 'Recall', value: diagnostics.recall, format: 'percentage' },
    { label: 'Accuracy', value: diagnostics.accuracy, format: 'percentage' },
    { label: 'F1 Score', value: diagnostics.f1Score, format: 'decimal' }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Model Diagnostics</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Confusion Matrix */}
        <div>
          <h4 className="text-md font-medium text-gray-700 mb-4">Confusion Matrix</h4>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-3 text-left text-sm font-medium text-gray-500"></th>
                  <th className="p-3 text-center text-sm font-medium text-gray-500">Predicted No</th>
                  <th className="p-3 text-center text-sm font-medium text-gray-500">Predicted Yes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-3 text-sm font-medium text-gray-700 bg-gray-50">Actual No</td>
                  <td className="p-3 text-center text-sm bg-green-50 text-green-800 font-semibold">
                    {confusionMatrix[0][0]}
                  </td>
                  <td className="p-3 text-center text-sm bg-red-50 text-red-800 font-semibold">
                    {confusionMatrix[0][1]}
                  </td>
                </tr>
                <tr className="border-t">
                  <td className="p-3 text-sm font-medium text-gray-700 bg-gray-50">Actual Yes</td>
                  <td className="p-3 text-center text-sm bg-red-50 text-red-800 font-semibold">
                    {confusionMatrix[1][0]}
                  </td>
                  <td className="p-3 text-center text-sm bg-green-50 text-green-800 font-semibold">
                    {confusionMatrix[1][1]}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-2 text-xs text-gray-500">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-100 border border-green-200 rounded mr-1"></div>
                <span>Correct Predictions</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-100 border border-red-200 rounded mr-1"></div>
                <span>Incorrect Predictions</span>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div>
          <h4 className="text-md font-medium text-gray-700 mb-4">Performance Metrics</h4>
          <div className="space-y-4">
            {metrics.map((metric, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">{metric.label}</span>
                <span className="text-sm font-semibold text-gray-900">
                  {metric.format === 'percentage' 
                    ? `${(metric.value * 100).toFixed(1)}%`
                    : metric.value.toFixed(3)
                  }
                </span>
              </div>
            ))}
          </div>
          
          {/* Additional Info */}
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <h5 className="text-sm font-medium text-blue-900 mb-2">Model Performance Summary</h5>
            <div className="text-xs text-blue-800 space-y-1">
              <div>Total Predictions: {diagnostics.truePositives + diagnostics.falsePositives + diagnostics.trueNegatives + diagnostics.falseNegatives}</div>
              <div>True Positives: {diagnostics.truePositives}</div>
              <div>False Positives: {diagnostics.falsePositives}</div>
              <div>True Negatives: {diagnostics.trueNegatives}</div>
              <div>False Negatives: {diagnostics.falseNegatives}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};