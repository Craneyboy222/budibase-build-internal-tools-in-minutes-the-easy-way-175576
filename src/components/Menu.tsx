import React, { useState } from 'react';
import PropTypes from 'prop-types';

interface MenuItem {
  label: string;
  onClick: () => void;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  const [open, setOpen] = useState(false);

  const handleToggle = () => setOpen(!open);

  return (
    <div className="relative">
      <button onClick={handleToggle} className="px-4 py-2 bg-gray-800 text-white rounded">
        Menu
      </button>
      {open && (
        <ul className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-md">
          {items.map((item, index) => (
            <li key={index} className="block px-4 py-2 hover:bg-gray-200 cursor-pointer" onClick={item.onClick}>
              {item.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

Menu.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      onClick: PropTypes.func.isRequired,
    })
  ).isRequired,
};

export default Menu;
