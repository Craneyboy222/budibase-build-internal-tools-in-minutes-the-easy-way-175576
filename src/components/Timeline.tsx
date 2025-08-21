import React from 'react';

interface TimelineEvent {
  title: string;
  description: string;
  datetime: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="timeline">
      <ul className="divide-y divide-gray-200">
        {events.map((event, index) => (
          <li key={index} className="py-4 flex space-x-3">
            <div className="flex-shrink-0">
              <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-indigo-500 text-white">
                {index + 1}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-900">{event.title}</p>
              <p className="text-sm text-gray-500">{event.description}</p>
              <p className="text-sm text-gray-400">{event.datetime}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Timeline;
