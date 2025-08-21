import React from 'react';

const AppLayout: React.FC = ({ children }) => {
  return (
    <div>
      <header>
        <h1>Enterprise App</h1>
      </header>
      <main>{children}</main>
      <footer>
        <p>&copy; 2025 Your Company</p>
      </footer>
    </div>
  );
};

export default AppLayout;