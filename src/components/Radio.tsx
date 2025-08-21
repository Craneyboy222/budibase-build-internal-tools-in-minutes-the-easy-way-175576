import React from 'react';

interface RadioProps {
  name: string;
  options: { label: string; value: string; }[];
  selectedValue: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Radio: React.FC<RadioProps> = ({ name, options, selectedValue, onChange }) => {
  return (
    <div className="mb-4">
      {options.map((option) => (
        <div key={option.value} className="flex items-center">
          <input
            id={option.value}
            name={name}
            type="radio"
            value={option.value}
            checked={selectedValue === option.value}
            onChange={onChange}
            className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
          />
          <label htmlFor={option.value} className="ml-3 block text-sm font-medium text-gray-700">
            {option.label}
          </label>
        </div>
      ))}
    </div>
  );
};

export default Radio;