import React from 'react';

interface LoadingProps {
  message?: string;
}

const Loading: React.FC<LoadingProps> = ({ message = 'Loading...' }) => {
  return (
    <div role="status" aria-live="polite" className="flex items-center justify-center p-4">
      <svg className="animate-spin h-5 w-5 mr-3 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291l1.707 1.707C9.98 20.524 11.99 21 14 21v-4c-1.481 0-2.868-.404-4.02-1.098L6 17.291z"></path>
      </svg>
      <span>{message}</span>
    </div>
  );
};

export default Loading;