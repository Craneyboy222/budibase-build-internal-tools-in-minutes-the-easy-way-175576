import React, { useState } from 'react';

interface RatingProps {
  totalStars?: number;
}

const Rating: React.FC<RatingProps> = ({ totalStars = 5 }) => {
  const [rating, setRating] = useState(0);

  return (
    <div className="flex">
      {[...Array(totalStars)].map((_, index) => (
        <button
          key={index}
          onClick={() => setRating(index + 1)}
          className={index < rating ? 'text-yellow-500' : 'text-gray-300'}
          aria-label={`Rate ${index + 1} star`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;