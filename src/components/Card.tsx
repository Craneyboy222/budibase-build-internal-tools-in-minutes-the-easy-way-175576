import React from 'react';

type CardProps = {
  title: string;
  children: React.ReactNode;
};

const Card: React.FC<CardProps> = ({ title, children }) => {
  return (
    <div className="border rounded-lg shadow-lg overflow-hidden">
      <div className="bg-gray-200 p-4 font-bold">
        {title}
      </div>
      <div className="p-4">
        {children}
      </div>
    </div>
  );
};

export default Card;