import React from 'react';

interface MetricProps {
  label: string;
  value: string | number;
  trend: 'up' | 'down' | 'neutral';
}

const Metric: React.FC<MetricProps> = ({ label, value, trend }) => {
  const trendColor = trend === 'up' ? 'text-green-500' : trend === 'down' ? 'text-red-500' : 'text-gray-500';
  const trendIcon = trend === 'up' ? '▲' : trend === 'down' ? '▼' : '▬';

  return (
    <div className="metric bg-white shadow rounded-lg p-4">
      <h3 className="text-sm font-medium text-gray-500 truncate">{label}</h3>
      <div className="mt-1 flex items-baseline justify-between">
        <p className="text-3xl font-semibold text-gray-900">{value}</p>
        <span className={`text-lg font-semibold ${trendColor}`}>{trendIcon}</span>
      </div>
    </div>
  );
};

export default Metric;
