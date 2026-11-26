import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

interface AppLayoutProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function AppLayout({ theme, onToggleTheme }: AppLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* Sidebar — always visible on desktop */}
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((p) => !p)}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* Mobile sidebar trigger is hidden; use header hamburger */}
      {mobileOpen && (
        <Sidebar
          collapsed={false}
          onToggle={() => setMobileOpen(false)}
          onMobileClose={() => setMobileOpen(false)}
        />
      )}

      {/* Main content area */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          collapsed ? 'lg:ml-20' : 'lg:ml-64'
        }`}
      >
        <Header
          onMenuToggle={() => setMobileOpen((p) => !p)}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
