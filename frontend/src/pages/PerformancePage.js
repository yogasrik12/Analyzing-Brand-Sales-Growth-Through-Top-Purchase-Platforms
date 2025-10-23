import React from 'react';
import { ScatterChart, Scatter, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PerformancePage = ({ data }) => {
  const clusterData = data.clusters || [];
  const clusterSummary = data.clusterSummary || [];
  const ctrConversionData = data.ctrConversion || [];
  const topPlatforms = data.topPlatforms || [];

  const lowEngagement = clusterData.filter(d => d.engagement === 'Low');
  const mediumEngagement = clusterData.filter(d => d.engagement === 'Medium');
  const highEngagement = clusterData.filter(d => d.engagement === 'High');

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Performance Analysis</h1>
        <p className="text-gray-600 mt-2">CTR, conversion rates, and customer segmentation insights</p>
      </div>

      {/* K-Means Clustering */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h3 className="text-lg font-semibold mb-2">Customer Segmentation (K-Means Clustering)</h3>
        <p className="text-sm text-gray-600 mb-6">Income vs Ad Spend segmented by engagement level</p>
        <ResponsiveContainer width="100%" height={350}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              type="number" 
              dataKey="income" 
              name="Income" 
              label={{ value: 'Income ($)', position: 'bottom' }}
            />
            <YAxis 
              type="number" 
              dataKey="adSpend" 
              name="Ad Spend" 
              label={{ value: 'Ad Spend ($)', angle: -90, position: 'left' }}
            />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Legend />
            <Scatter 
              name="Low Engagement" 
              data={lowEngagement} 
              fill="#60a5fa" 
            />
            <Scatter 
              name="Medium Engagement" 
              data={mediumEngagement} 
              fill="#fbbf24" 
            />
            <Scatter 
              name="High Engagement" 
              data={highEngagement} 
              fill="#1e3a8a" 
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Cluster Summary */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h3 className="text-lg font-semibold mb-6">Cluster Summary</h3>
        <div className="space-y-4">
          {clusterSummary.map((cluster, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-4">
                <div className={`w-4 h-4 rounded-full ${
                  idx === 0 ? 'bg-blue-900' : 
                  idx === 1 ? 'bg-yellow-400' : 
                  'bg-blue-400'
                }`}></div>
                <div>
                  <div className="font-semibold text-gray-900">{cluster.name}</div>
                  <div className="text-sm text-gray-600">{cluster.customers} customers</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">
                  Avg Income: <span className="font-semibold">${cluster.avgIncome.toLocaleString()}</span>
                </div>
                <div className="text-sm text-gray-600">
                  Avg Spend: <span className="font-semibold">${cluster.avgSpend.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTR vs Conversion */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h3 className="text-lg font-semibold mb-6">CTR vs Conversion Rate by Campaign Type</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={ctrConversionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="type" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="ctr" 
              stroke="#1e3a8a" 
              name="CTR %" 
              strokeWidth={2} 
            />
            <Line 
              type="monotone" 
              dataKey="conversion" 
              stroke="#fbbf24" 
              name="Conversion %" 
              strokeWidth={2} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top Performing Platforms */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-6">Top Performing Platforms</h3>
        <div className="space-y-4">
          {topPlatforms.map((platform, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 border-b last:border-b-0">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-700">
                  {idx + 1}
                </div>
                <div>
                  <div className="font-semibold">{platform.name}</div>
                  <div className="text-sm text-gray-600">ROI: {platform.roi}%</div>
                </div>
              </div>
              <div className="flex gap-8 text-sm">
                <div>
                  <div className="text-gray-600">CTR</div>
                  <div className="font-semibold">{platform.ctr}%</div>
                </div>
                <div>
                  <div className="text-gray-600">Conversion</div>
                  <div className="font-semibold text-yellow-600">{platform.conversion}%</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PerformancePage;