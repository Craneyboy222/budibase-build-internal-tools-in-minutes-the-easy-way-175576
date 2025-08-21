import React from 'react';

interface NotificationProps {
  title: string;
  message: string;
  onDismiss: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onDismiss }) => (
  <div
    className="fixed top-0 right-0 mt-4 mr-4 bg-white border rounded-lg shadow-lg p-4 w-80"
    role="alert"
    aria-live="assertive"
  >
    <h4 className="font-bold text-lg" aria-label="Notification title">{title}</h4>
    <p className="mt-2 text-sm" aria-label="Notification message">{message}</p>
    <button
      className="mt-2 text-blue-500 hover:underline"
      onClick={onDismiss}
      aria-label="Dismiss notification"
    >
      Dismiss
    </button>
  </div>
);

export default Notification;
