import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, CheckCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Rating } from '../ui/Rating';
import { Button } from '../ui/Button';
import { Lawyer } from '../../types';
interface LawyerCardProps {
  lawyer: Lawyer;
}
export function LawyerCard({ lawyer }: LawyerCardProps) {
  return (
    <Card hover className="h-full flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <Avatar src={lawyer.avatar} alt={lawyer.name} size="lg" />
          <div className="ml-3">
            <div className="flex items-center">
              <h3 className="text-lg font-bold text-gray-900">{lawyer.name}</h3>
              {lawyer.verified &&
              <CheckCircle className="ml-1 h-4 w-4 text-blue-500" />
              }
            </div>
            <p className="text-sm text-gray-600">{lawyer.specialty}</p>
            <div className="flex items-center mt-1 text-xs text-gray-500">
              <MapPin className="h-3 w-3 mr-1" />
              {lawyer.location}
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900">
            ${lawyer.hourlyRate}
          </p>
          <p className="text-xs text-gray-500">/hour</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-600 line-clamp-2">{lawyer.bio}</p>
      </div>

      <div className="flex items-center justify-between mb-4">
        <Rating rating={lawyer.rating} count={lawyer.reviewCount} size="sm" />
        <Badge variant="secondary">{lawyer.yearsExperience} years exp.</Badge>
      </div>

      <div className="mt-auto pt-4 border-t border-gray-100">
        <Link to={`/lawyers/${lawyer.id}`}>
          <Button variant="outline" fullWidth size="sm">
            View Profile
          </Button>
        </Link>
      </div>
    </Card>);

}