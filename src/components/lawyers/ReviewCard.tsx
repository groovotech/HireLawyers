import React from 'react';
import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Rating } from '../ui/Rating';
import { Review } from '../../types';
interface ReviewCardProps {
  review: Review;
}
export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <Card className="bg-gray-50 border-none">
      <div className="flex items-center mb-3">
        <Avatar src={review.authorAvatar} alt={review.authorName} size="sm" />
        <div className="ml-3">
          <p className="text-sm font-medium text-gray-900">
            {review.authorName}
          </p>
          <p className="text-xs text-gray-500">{review.date}</p>
        </div>
      </div>
      <Rating rating={review.rating} showCount={false} size="sm" />
      <p className="mt-3 text-sm text-gray-600 italic">"{review.comment}"</p>
    </Card>);

}