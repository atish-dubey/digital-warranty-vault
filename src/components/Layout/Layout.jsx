import React from 'react';
import Header from './Header';

const Layout = ({ children, theme, toggleTheme }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-all duration-300">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="pt-16">
        {children}
      </main>
    </div>
  );
};

export default Layout;