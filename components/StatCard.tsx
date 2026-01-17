
import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: string;
  icon?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, unit, trend, color = 'blue', icon }) => {
  const trendColors = {
    up: 'text-green-600',
    down: 'text-red-600',
    neutral: 'text-gray-600',
  };

  const bgColors: Record<string, string> = {
    blue: 'bg-blue-50',
    green: 'bg-green-50',
    red: 'bg-red-50',
    amber: 'bg-amber-50',
    indigo: 'bg-indigo-50',
  };

  const borderColors: Record<string, string> = {
    blue: 'border-blue-200',
    green: 'border-green-200',
    red: 'border-red-200',
    amber: 'border-amber-200',
    indigo: 'border-indigo-200',
  };

  return (
    <div className={`p-5 rounded-2xl border ${borderColors[color] || 'border-gray-200'} ${bgColors[color] || 'bg-white'} shadow-sm`}>
      <div className="flex justify-between items-start mb-2">
        <span className="text-gray-500 font-medium text-sm">{label}</span>
        {icon && <div className={`text-${color}-600`}>{icon}</div>}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-gray-900">{value}</span>
        {unit && <span className="text-sm text-gray-500">{unit}</span>}
      </div>
      {trend && (
        <div className={`mt-2 text-xs font-semibold ${trendColors[trend]}`}>
          {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trend === 'up' ? 'Improved' : trend === 'down' ? 'Declined' : 'Stable'}
        </div>
      )}
    </div>
  );
};

export default StatCard;
