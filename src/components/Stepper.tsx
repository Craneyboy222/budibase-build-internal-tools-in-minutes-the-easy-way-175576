import React from 'react';
import { CheckIcon } from '@heroicons/react/solid';

interface Step {
  name: string;
  description: string;
  status: 'complete' | 'current' | 'upcoming';
}

interface StepperProps {
  steps: Step[];
}

const Stepper: React.FC<StepperProps> = ({ steps }) => {
  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => (
          <li key={step.name} className="relative">
            {step.status === 'complete' ? (
              <div className="flex items-center">
                <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600">
                  <CheckIcon className="h-5 w-5 text-white" aria-hidden="true" />
                  <span className="sr-only">{step.name}</span>
                </span>
                {stepIdx !== steps.length - 1 ? (
                  <div className="absolute left-0 top-0 h-0.5 w-full bg-indigo-600" aria-hidden="true" />
                ) : null}
              </div>
            ) : step.status === 'current' ? (
              <div className="flex items-center" aria-current="step">
                <span className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-indigo-600">
                  <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" aria-hidden="true" />
                  <span className="sr-only">{step.name}</span>
                </span>
                {stepIdx !== steps.length - 1 ? (
                  <div className="absolute left-0 top-0 h-0.5 w-full bg-gray-300" aria-hidden="true" />
                ) : null}
              </div>
            ) : (
              <div className="flex items-center">
                <span className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300">
                  <span className="h-2.5 w-2.5 rounded-full bg-transparent" aria-hidden="true" />
                  <span className="sr-only">{step.name}</span>
                </span>
                {stepIdx !== steps.length - 1 ? (
                  <div className="absolute left-0 top-0 h-0.5 w-full bg-gray-300" aria-hidden="true" />
                ) : null}
              </div>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;
