import React from 'react';
import { Lightbulb, TrendingUp, AlertCircle } from 'lucide-react';

const StrategyPage = ({ data }) => {
  const insights = data.insights || [];
  const associationRules = data.associationRules || [];
  const frequentItemsets = data.frequentItemsets || [];

  const getImpactBadge = (impact) => {
    const colors = {
      'High Impact': 'bg-green-100 text-green-800',
      'Medium Impact': 'bg-yellow-100 text-yellow-800',
      'Low Impact': 'bg-gray-100 text-gray-800'
    };
    return colors[impact] || colors['Low Impact'];
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Marketing Strategy Insights</h1>
        <p className="text-gray-600 mt-2">Data-driven recommendations from association rule mining</p>
      </div>

      {/* Marketing Insights */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {insights.map((insight, idx) => (
          <div key={idx} className="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-400">
            <div className="flex items-start gap-3 mb-3">
              <div className="bg-yellow-100 p-2 rounded-lg">
                {idx === 0 ? <TrendingUp className="w-5 h-5 text-yellow-600" /> :
                 idx === 1 ? <Lightbulb className="w-5 h-5 text-yellow-600" /> :
                 idx === 2 ? <AlertCircle className="w-5 h-5 text-yellow-600" /> :
                 <TrendingUp className="w-5 h-5 text-yellow-600" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-lg">{insight.title}</h4>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getImpactBadge(insight.impact)}`}>
                    {insight.impact}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{insight.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Association Rules (Apriori Algorithm) */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h3 className="text-lg font-semibold mb-2">Association Rules (Apriori Algorithm)</h3>
        <p className="text-sm text-gray-600 mb-6">Discovered patterns with support, confidence, and lift metrics</p>
        
        <div className="space-y-4">
          {associationRules.map((rule, idx) => (
            <div key={idx} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3 flex-1">
                  <div className="px-3 py-1 bg-blue-100 rounded text-sm font-medium text-blue-900">
                    {rule.antecedent}
                  </div>
                  <span className="text-gray-400">→</span>
                  <div className="px-3 py-1 bg-yellow-100 rounded text-sm font-medium text-yellow-900">
                    {rule.consequent}
                  </div>
                </div>
                <div className="px-3 py-1 bg-green-100 text-green-800 rounded text-sm font-semibold">
                  Lift: {rule.lift}×
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-gray-600">Support</div>
                  <div className="font-semibold">{rule.support}%</div>
                </div>
                <div>
                  <div className="text-gray-600">Confidence</div>
                  <div className="font-semibold">{rule.confidence}%</div>
                </div>
                <div>
                  <div className="text-gray-600">Lift</div>
                  <div className="font-semibold">{rule.lift}×</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Frequent Itemsets */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-2">Frequent Itemsets</h3>
        <p className="text-sm text-gray-600 mb-6">Most common tool and channel combinations</p>
        
        <div className="space-y-3">
          {frequentItemsets.map((itemset, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-blue-900 text-white rounded-full flex items-center justify-center font-bold">
                  {idx + 1}
                </div>
                <div>
                  <div className="font-semibold">{itemset.combination}</div>
                  <div className="text-sm text-gray-600">{itemset.occurrences} occurrences</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-900">{itemset.percentage}%</div>
                <div className="text-xs text-gray-600">of total</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Actions */}
      <div className="mt-8 bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6">
        <div className="flex items-start gap-3">
          <Lightbulb className="w-6 h-6 text-yellow-600 mt-1" />
          <div>
            <h4 className="font-semibold text-lg mb-2">Recommended Actions:</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Prioritize YouTube + Email campaigns for high-income segments (1.85× conversion lift)</li>
              <li>• Leverage Social Media + Hootsuite for awareness campaigns targeting engagement</li>
              <li>• Implement Google Ads + Meta Business Suite integration for conversion optimization</li>
              <li>• Focus retention efforts on customers with 2000+ loyalty points via email channels</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategyPage;