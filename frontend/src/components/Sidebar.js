import React from 'react';
import { Activity, TrendingUp, Target, DollarSign, Lightbulb } from 'lucide-react';

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'performance', label: 'Performance', icon: TrendingUp },
    { id: 'analytics', label: 'Analytics', icon: Target },
    { id: 'roi', label: 'Campaign ROI', icon: DollarSign },
    { id: 'strategy', label: 'Marketing Strategy', icon: Lightbulb }
  ];

  return (
    <div className="w-64 bg-white shadow-lg">
      <div className="p-6">
        <div className="flex items-center gap-2 text-2xl font-bold text-blue-900">
          <Activity className="w-8 h-8" />
          <span>Analytics Pro</span>
        </div>
      </div>
      
      <nav className="mt-6">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => setCurrentPage(item.id)}
            className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors ${
              currentPage === item.id 
                ? 'bg-blue-900 text-white' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;