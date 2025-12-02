import React from 'react';
import Header from './Header';
import BottomNav from './BottomNav';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header Section - Sticky */}
      <Header />
      
      {/* Main Content Area */}
      <main className="flex-1 pt-16 pb-20 px-4 max-w-4xl mx-auto w-full">
        {children}
      </main>
      
      {/* Bottom Navigation - Fixed */}
      <BottomNav />
    </div>
  );
};

export default Layout;