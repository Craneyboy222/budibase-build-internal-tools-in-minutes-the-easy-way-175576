import React from 'react';
import { ExclamationCircleIcon } from '@heroicons/react/outline';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const getBgColor = () => {
    switch (type) {
      case 'success':
        return 'bg-green-100 text-green-700';
      case 'error':
        return 'bg-red-100 text-red-700';
      case 'warning':
        return 'bg-yellow-100 text-yellow-700';
      case 'info':
      default:
        return 'bg-blue-100 text-blue-700';
    }
  };

  return (
    <div
      className={`flex items-center p-4 rounded-md shadow-md ${getBgColor()}`}
      role="alert"
      aria-live="assertive"
    >
      <ExclamationCircleIcon className="w-6 h-6 mr-2" aria-hidden="true" />
      <span className="flex-1" aria-label="Alert message">{message}</span>
      <button
        className="ml-4 text-sm text-gray-500 hover:text-gray-700"
        onClick={onClose}
        aria-label="Close alert"
      >
        Close
      </button>
    </div>
  );
};

export default Alert;
