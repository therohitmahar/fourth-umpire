import React from 'react';

const Layout = ({ children }) => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display h-screen flex flex-col overflow-hidden text-gray-900 dark:text-gray-100 selection:bg-primary selection:text-white">
      <div className="flex-grow flex flex-col max-w-md mx-auto w-full relative">
        {children}
      </div>
    </div>
  );
};

export default Layout;
