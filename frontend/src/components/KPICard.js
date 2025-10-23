import React from 'react';

const KPICard = ({ title, value, change, icon: Icon, color }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm text-gray-600">{title}</div>
        <div className={`${color} p-2 rounded-lg`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-2">{value}</div>
      <div className="text-sm text-green-600">{change}</div>
    </div>
  );
};

export default KPICard;