import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Target, TrendingUp } from 'lucide-react';

const ROIPage = ({ data }) => {
  const roiTrend = data.roiTrend || [];
  const campaignROI = data.campaignROI || [];
  const platformEffectiveness = data.platformEffectiveness || [];
  const adSpendConversion = data.adSpendConversion || [];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Campaign ROI Analysis</h1>
        <p className="text-gray-600 mt-2">Return on investment and campaign effectiveness metrics</p>
      </div>

      {/* ROI Trend */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h3 className="text-lg font-semibold mb-2">ROI Trend Over Time</h3>
        <p className="text-sm text-gray-600 mb-6">Monthly ROI performance with ad spend correlation</p>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={roiTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="roi" 
              stroke="#fbbf24" 
              name="ROI" 
              strokeWidth={2} 
            />
            <Line 
              type="monotone" 
              dataKey="adSpend" 
              stroke="#1e3a8a" 
              name="Ad Spend ($)" 
              strokeWidth={2} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ROI by Campaign Type */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h3 className="text-lg font-semibold mb-6">ROI by Campaign Type</h3>
        <div className="space-y-4">
          {campaignROI.map((campaign, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  idx === 0 ? 'bg-blue-900' : 
                  idx === 1 ? 'bg-yellow-400' : 
                  'bg-blue-400'
                }`}>
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-lg">{campaign.type}</div>
                  <div className="text-sm text-gray-600">{campaign.conversions} conversions</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-yellow-600">{campaign.roi}%</div>
                <div className="text-sm text-gray-600">ROI</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Platform Effectiveness Comparison */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h3 className="text-lg font-semibold mb-2">Platform Effectiveness Comparison</h3>
        <p className="text-sm text-gray-600 mb-6">Cost per acquisition and ROI by advertising platform</p>
        <div className="space-y-4">
          {platformEffectiveness.map((platform, idx) => (
            <div key={idx} className="border-b last:border-b-0 pb-4 last:pb-0">
              <div className="flex justify-between items-center mb-3">
                <div className="font-semibold text-lg">{platform.platform}</div>
                <div className="flex items-center gap-2 text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-bold">{platform.roi}% ROI</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-gray-600">Ad Spend</div>
                  <div className="font-semibold">${platform.adSpend.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-gray-600">Conversions</div>
                  <div className="font-semibold">{platform.conversions}</div>
                </div>
                <div>
                  <div className="text-gray-600">CPA</div>
                  <div className="font-semibold">${platform.cpa}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ad Spend vs Conversion Rate */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-6">Ad Spend vs Conversion Rate</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={adSpendConversion}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="range" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Bar 
              yAxisId="left" 
              dataKey="conversions" 
              fill="#1e3a8a" 
              name="Conversions" 
            />
            <Bar 
              yAxisId="right" 
              dataKey="avgROI" 
              fill="#fbbf24" 
              name="Avg ROI %" 
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ROIPage;