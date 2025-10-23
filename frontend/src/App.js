import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import OverviewPage from './pages/OverviewPage';
import PerformancePage from './pages/PerformancePage';
import AnalyticsPage from './pages/AnalyticsPage';
import ROIPage from './pages/ROIPage';
import StrategyPage from './pages/StrategyPage';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [currentPage, setCurrentPage] = useState('overview');
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, [currentPage]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const endpoints = {
        overview: '/overview',
        performance: '/performance',
        analytics: '/analytics',
        roi: '/roi',
        strategy: '/strategy'
      };
      
      const response = await axios.get(`${API_BASE}${endpoints[currentPage]}`);
      setData(response.data);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load data. Please ensure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const renderPage = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-900 mx-auto mb-4"></div>
            <div className="text-xl text-gray-600">Loading data...</div>
          </div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center bg-red-50 p-8 rounded-lg">
            <div className="text-red-600 text-xl mb-2">⚠️ Error</div>
            <div className="text-gray-700">{error}</div>
            <button 
              onClick={fetchData}
              className="mt-4 px-6 py-2 bg-blue-900 text-white rounded hover:bg-blue-800"
            >
              Retry
            </button>
          </div>
        </div>
      );
    }

    switch(currentPage) {
      case 'overview': return <OverviewPage data={data} />;
      case 'performance': return <PerformancePage data={data} />;
      case 'analytics': return <AnalyticsPage data={data} />;
      case 'roi': return <ROIPage data={data} />;
      case 'strategy': return <StrategyPage data={data} />;
      default: return <OverviewPage data={data} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 overflow-auto">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;