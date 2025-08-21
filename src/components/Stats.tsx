import React from 'react';

interface StatsProps {
  stats: {
    label: string;
    value: string | number;
  }[];
}

const Stats: React.FC<StatsProps> = ({ stats }) => {
  return (
    <div className="stats grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="stat bg-white shadow rounded-lg p-4">
          <h3 className="text-sm font-medium text-gray-500 truncate">{stat.label}</h3>
          <p className="mt-1 text-3xl font-semibold text-gray-900">{stat.value}</p>
        </div>
      ))}
    </div>
  );
};

export default Stats;
