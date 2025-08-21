import React from 'react';
import { CheckCircleIcon, ExclamationIcon } from '@heroicons/react/outline';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  visible: boolean;
  onDismiss: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, visible, onDismiss }) => {
  if (!visible) return null;

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircleIcon className="w-5 h-5 text-green-500" aria-hidden="true" />;
      case 'error':
      default:
        return <ExclamationIcon className="w-5 h-5 text-red-500" aria-hidden="true" />;
    }
  };

  return (
    <div
      className="fixed bottom-4 right-4 bg-white border rounded-lg shadow-lg p-3 flex items-center"
      role="status"
      aria-live="polite"
    >
      {getIcon()}
      <span className="ml-3 text-sm font-medium" aria-label="Toast message">{message}</span>
      <button
        className="ml-auto text-gray-400 hover:text-gray-600"
        onClick={onDismiss}
        aria-label="Dismiss toast"
      >
        &times;
      </button>
    </div>
  );
};

export default Toast;
