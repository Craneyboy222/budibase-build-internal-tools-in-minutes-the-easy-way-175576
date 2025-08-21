import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  return (
    <div
      className={
        orientation === 'horizontal' ? 'border-t border-gray-300 my-4' : 'border-l border-gray-300 mx-2 h-full'
      }
      role="separator"
      aria-orientation={orientation}
    ></div>
  );
};

export default Divider;
