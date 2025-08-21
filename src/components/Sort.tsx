import React from 'react';

type SortProps = {
  options: string[];
  onSortChange: (selectedSort: string) => void;
};

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  const [selectedSort, setSelectedSort] = React.useState<string>('');

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedSort(value);
    onSortChange(value);
  };

  return (
    <div className="flex items-center">
      <label htmlFor="sort" className="mr-2">Sort by:</label>
      <select id="sort" value={selectedSort} onChange={handleSortChange} className="p-2 border rounded">
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  );
};

export default Sort;