import React, { useState } from 'react';
import { Outlet } from 'react-router';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export function Layout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleToggleSidebar = () => {
    if (window.innerWidth < 768) {
      setIsMobileMenuOpen(!isMobileMenuOpen);
    } else {
      setIsCollapsed(!isCollapsed);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      <Sidebar 
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      <div 
        className="transition-all duration-300 ml-0 md:ml-20 lg:ml-64"
        style={{ 
          marginLeft: window.innerWidth >= 1024 ? (isCollapsed ? '80px' : '256px') : window.innerWidth >= 768 ? '80px' : '0'
        }}
      >
        <Navbar isCollapsed={isCollapsed} onToggleSidebar={handleToggleSidebar} />
        <main className="pt-16 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}