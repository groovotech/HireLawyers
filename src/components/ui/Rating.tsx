import React from 'react';
import { Star } from 'lucide-react';
interface RatingProps {
  rating: number;
  count?: number;
  size?: 'sm' | 'md';
  showCount?: boolean;
}
export function Rating({
  rating,
  count,
  size = 'md',
  showCount = true
}: RatingProps) {
  const starSize = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4';
  return (
    <div className="flex items-center">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) =>
        <Star
          key={star}
          className={`${starSize} ${star <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`} />

        )}
      </div>
      {showCount && count !== undefined &&
      <span
        className={`ml-2 text-gray-500 ${size === 'sm' ? 'text-xs' : 'text-sm'}`}>

          ({count})
        </span>
      }
    </div>);

}