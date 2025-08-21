import React, { useState, ReactNode } from 'react';

interface WizardProps {
  steps: ReactNode[];
  onFinish: () => void;
}

const Wizard: React.FC<WizardProps> = ({ steps, onFinish }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onFinish();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="wizard">
      <div className="wizard-content">
        {steps[currentStep]}
      </div>
      <div className="wizard-navigation mt-4">
        <button onClick={prevStep} disabled={currentStep === 0} className="bg-gray-500 text-white px-4 py-2 rounded-md mr-2">
          Previous
        </button>
        <button onClick={nextStep} className="bg-indigo-600 text-white px-4 py-2 rounded-md">
          {currentStep === steps.length - 1 ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default Wizard;
