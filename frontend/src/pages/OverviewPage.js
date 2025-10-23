import React from 'react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { Users, DollarSign, TrendingUp, MousePointer } from 'lucide-react';
import KPICard from '../components/KPICard';
import MetricItem from '../components/MetricItem';

const OverviewPage = ({ data }) => {
  const kpis = data.kpis || {};
  const campaignData = data.campaignPerformance || [];
  const platformData = data.platformDistribution || [];
  const metrics = data.keyMetrics || {};

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600 mt-2">
          Real-time insights from customer behavior analysis
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard
          title="Total Customers"
          value={kpis.totalCustomers?.toLocaleString() || '0'}
          change="+12.5% from last month"
          icon={Users}
          color="bg-blue-500"
        />
        <KPICard
          title="Total Ad Spend"
          value={`${Math.round((kpis.totalAdSpend || 0) / 1000)}K`}
          change="+8.2% from last month"
          icon={DollarSign}
          color="bg-green-500"
        />
        <KPICard
          title="Avg Conversion Rate"
          value={`${kpis.avgConversionRate || 0}%`}
          change="+2.3% from last month"
          icon={TrendingUp}
          color="bg-purple-500"
        />
        <KPICard
          title="Avg CTR"
          value={`${kpis.avgCTR || 0}%`}
          change="+1.7% from last month"
          icon={MousePointer}
          color="bg-indigo-500"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Campaign Performance Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Campaign Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={campaignData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#1e3a8a" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Platform Distribution Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Platform Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={platformData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                dataKey="value"
              >
                {platformData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color || '#8884d8'} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Key Metrics Summary */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-6">Key Metrics Summary</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <MetricItem
            label="Average Income"
            value={`$${metrics.avgIncome?.toLocaleString() || '0'}`}
          />
          <MetricItem
            label="Avg Website Visits"
            value={metrics.avgWebsiteVisits?.toFixed(1) || '0'}
          />
          <MetricItem
            label="Avg Loyalty Points"
            value={metrics.avgLoyaltyPoints?.toLocaleString() || '0'}
          />
        </div>
      </div>
    </div>
  );
};

export default OverviewPage;
