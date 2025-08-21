import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-100 p-6">
      <ul>
        <li><Link to="/dashboard" className="block py-2 px-4 hover:bg-gray-200">Dashboard</Link></li>
        <li><Link to="/settings" className="block py-2 px-4 hover:bg-gray-200">Settings</Link></li>
        <li><Link to="/support" className="block py-2 px-4 hover:bg-gray-200">Support</Link></li>
      </ul>
    </aside>
  );
};

export default Sidebar;