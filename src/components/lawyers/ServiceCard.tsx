import React from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Service } from '../../types';
interface ServiceCardProps {
  service: Service;
  onSelect?: () => void;
}
export function ServiceCard({ service, onSelect }: ServiceCardProps) {
  return (
    <Card className="h-full flex flex-col border-l-4 border-l-blue-900">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-bold text-gray-900">{service.title}</h3>
        <span className="text-xl font-bold text-blue-900">
          ${service.price}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-4 flex-grow">
        {service.description}
      </p>

      <div className="flex items-center text-xs text-gray-500 mb-6">
        <Clock className="h-4 w-4 mr-1" />
        <span>Delivery: {service.deliveryTime}</span>
      </div>

      <Button
        onClick={onSelect}
        variant="primary"
        fullWidth
        className="mt-auto group">

        Select Service
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Button>
    </Card>);

}