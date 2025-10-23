import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

const AnalyticsPage = ({ data }) => {
  const metrics = data.classificationMetrics || {};
  const confusionMatrix = data.confusionMatrix || {};
  const featureImportance = data.featureImportance || [];
  const channelPredictions = data.channelPredictions || [];

  const getBarColor = (idx) => {
    const colors = ['bg-blue-900', 'bg-yellow-500', 'bg-blue-500', 'bg-purple-500', 'bg-pink-500'];
    return colors[idx] || 'bg-gray-500';
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Classification Analytics</h1>
        <p className="text-gray-600 mt-2">ML model performance and conversion predictions</p>
      </div>

      {/* Classification Metrics */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600 mb-2">Accuracy</div>
          <div className="text-3xl font-bold text-blue-900">{metrics.accuracy}%</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600 mb-2">Precision</div>
          <div className="text-3xl font-bold text-yellow-600">{metrics.precision}%</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600 mb-2">Recall</div>
          <div className="text-3xl font-bold text-blue-900">{metrics.recall}%</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600 mb-2">F1-Score</div>
          <div className="text-3xl font-bold text-yellow-600">{metrics.f1Score}%</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Confusion Matrix */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-6">Confusion Matrix</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-100 p-6 rounded-lg border-2 border-green-500">
              <div className="flex items-center gap-2 text-sm text-green-700 mb-1">
                <CheckCircle className="w-4 h-4" />
                <span>True Positive</span>
              </div>
              <div className="text-3xl font-bold text-green-900">
                {confusionMatrix.truePositive || 0}
              </div>
            </div>
            <div className="bg-red-100 p-6 rounded-lg border-2 border-red-500">
              <div className="flex items-center gap-2 text-sm text-red-700 mb-1">
                <XCircle className="w-4 h-4" />
                <span>False Positive</span>
              </div>
              <div className="text-3xl font-bold text-red-900">
                {confusionMatrix.falsePositive || 0}
              </div>
            </div>
            <div className="bg-red-100 p-6 rounded-lg border-2 border-red-500">
              <div className="flex items-center gap-2 text-sm text-red-700 mb-1">
                <XCircle className="w-4 h-4" />
                <span>False Negative</span>
              </div>
              <div className="text-3xl font-bold text-red-900">
                {confusionMatrix.falseNegative || 0}
              </div>
            </div>
            <div className="bg-green-100 p-6 rounded-lg border-2 border-green-500">
              <div className="flex items-center gap-2 text-sm text-green-700 mb-1">
                <CheckCircle className="w-4 h-4" />
                <span>True Negative</span>
              </div>
              <div className="text-3xl font-bold text-green-900">
                {confusionMatrix.trueNegative || 0}
              </div>
            </div>
          </div>
        </div>

        {/* Feature Importance */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-6">Feature Importance</h3>
          <div className="space-y-4">
            {featureImportance.map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">{item.feature}</span>
                  <span className="text-sm font-semibold">
                    {(item.importance * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getBarColor(idx)}`}
                    style={{ width: `${item.importance * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Channel-wise Predictions */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-6">Channel-wise Conversion Predictions</h3>
        <div className="space-y-4">
          {channelPredictions.map((channel, idx) => (
            <div key={idx} className="border rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <div className="font-semibold text-lg">{channel.channel}</div>
                  <div className="text-sm text-gray-600">{channel.accuracy}% accurate</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Probability</div>
                  <div className="text-2xl font-bold text-yellow-600">
                    {channel.probability}%
                  </div>
                </div>
              </div>
              <div className="flex gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Predicted:</span>
                  <span className="font-semibold ml-2">{channel.predicted}</span>
                </div>
                <div>
                  <span className="text-gray-600">Actual:</span>
                  <span className="font-semibold ml-2">{channel.actual}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;