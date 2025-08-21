import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="mt-4">
      <ul className="flex space-x-4">
        <li><Link to="/" className="hover:underline">Home</Link></li>
        <li><Link to="/projects" className="hover:underline">Projects</Link></li>
        <li><Link to="/templates" className="hover:underline">Templates</Link></li>
        <li><Link to="/users" className="hover:underline">Users</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;