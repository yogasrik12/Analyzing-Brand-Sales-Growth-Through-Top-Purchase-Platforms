import React from 'react';

const MetricItem = ({ label, value }) => {
  return (
    <div>
      <div className="text-sm text-gray-600 mb-1">{label}</div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
    </div>
  );
};

export default MetricItem;