import React from 'react';

type FilterProps = {
  options: string[];
  onFilterChange: (selectedFilters: string[]) => void;
};

const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  const [selectedFilters, setSelectedFilters] = React.useState<string[]>([]);

  const toggleFilter = (option: string) => {
    const updatedFilters = selectedFilters.includes(option)
      ? selectedFilters.filter((f) => f !== option)
      : [...selectedFilters, option];
    setSelectedFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  return (
    <div role="group" aria-label="Filter options">
      {options.map((option) => (
        <label key={option} className="flex items-center">
          <input
            type="checkbox"
            checked={selectedFilters.includes(option)}
            onChange={() => toggleFilter(option)}
            className="mr-2"
          />
          {option}
        </label>
      ))}
    </div>
  );
};

export default Filter;