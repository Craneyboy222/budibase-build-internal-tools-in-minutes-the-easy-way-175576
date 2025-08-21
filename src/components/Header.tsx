import React from 'react';
import Navigation from './Navigation';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 text-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <h1 className="text-xl font-bold">Enterprise App</h1>
        <Navigation />
      </div>
    </header>
  );
};

export default Header;