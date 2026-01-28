import React from 'react';
import { Card } from '../ui/Card';
interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    label: string;
    positive: boolean;
  };
}
export function StatCard({ title, value, icon, trend }: StatCardProps) {
  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 truncate">{title}</p>
          <p className="mt-1 text-3xl font-semibold text-gray-900">{value}</p>
        </div>
        <div className="p-2 bg-blue-50 rounded-lg">{icon}</div>
      </div>
      {trend &&
      <div className="mt-4 flex items-center text-sm">
          <span
          className={`font-medium ${trend.positive ? 'text-green-600' : 'text-red-600'}`}>

            {trend.positive ? '+' : ''}
            {trend.value}%
          </span>
          <span className="ml-2 text-gray-500">{trend.label}</span>
        </div>
      }
    </Card>);

}