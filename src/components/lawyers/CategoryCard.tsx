import React, { Component } from 'react';
import * as Icons from 'lucide-react';
import { Card } from '../ui/Card';
import { Category } from '../../types';
interface CategoryCardProps {
  category: Category;
  onClick?: () => void;
}
export function CategoryCard({ category, onClick }: CategoryCardProps) {
  // Dynamically get icon component
  const IconComponent = (Icons as any)[category.icon] || Icons.HelpCircle;
  return (
    <Card
      hover
      className="cursor-pointer group hover:border-blue-500 transition-colors"
      onClick={onClick}>

      <div className="flex flex-col items-center text-center">
        <div className="h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
          <IconComponent className="h-6 w-6 text-blue-900" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          {category.name}
        </h3>
        <p className="text-sm text-gray-500">{category.description}</p>
      </div>
    </Card>);

}