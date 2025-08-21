import React from 'react';

const Spinner: React.FC = () => (
  <div className="flex justify-center items-center">
    <div
      className="animate-spin rounded-full h-8 w-8 border-t-4 border-blue-500"
      role="status"
      aria-label="Loading spinner"
    ></div>
  </div>
);

export default Spinner;
