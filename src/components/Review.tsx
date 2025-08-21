import React from 'react';
import { StarIcon } from '@heroicons/react/solid';

interface ReviewProps {
  rating: number;
  maxRating?: number;
  onRate?: (rating: number) => void;
}

const Review: React.FC<ReviewProps> = ({ rating, maxRating = 5, onRate }) => {
  const handleClick = (rate: number) => {
    if (onRate) onRate(rate);
  };

  return (
    <div className="flex items-center" role="radiogroup" aria-label="Rating">
      {[...Array(maxRating)].map((_, index) => (
        <StarIcon
          key={index}
          className={`w-6 h-6 cursor-pointer ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          onClick={() => handleClick(index + 1)}
          role="radio"
          aria-checked={index < rating}
          aria-label={`Rate ${index + 1} star`}
        />
      ))}
    </div>
  );
};

export default Review;
