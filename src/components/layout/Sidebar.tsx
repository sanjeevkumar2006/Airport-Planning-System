import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Plane, Cpu, Layers, Search, Wrench,
  BarChart3, BookOpen, FileText, Settings, GraduationCap,
  Map, ChevronLeft, X
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onMobileClose?: () => void;
}

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/simulator', label: 'Airport Simulator', icon: Map },
  { path: '/strips', label: 'STRIPS Planner', icon: Cpu },
  { path: '/goal-stack', label: 'Goal-Stack Planner', icon: Layers },
  { path: '/ucs', label: 'Uniform Cost Search', icon: Search },
  { path: '/workspace', label: 'Planning Workspace', icon: Wrench },
  { path: '/comparison', label: 'Algorithm Comparison', icon: BarChart3 },
  { path: '/scenarios', label: 'Scenarios', icon: Plane },
  { path: '/learning', label: 'Learning Center', icon: BookOpen },
  { path: '/quiz', label: 'Quiz & Practice', icon: GraduationCap },
  { path: '/reports', label: 'Reports', icon: FileText },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ collapsed, onToggle, onMobileClose }: SidebarProps) {
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      {!collapsed && onMobileClose && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full z-50 bg-gradient-to-b from-[#1e3a5f] via-[#4f46e5] to-[#7c3aed] text-white transition-all duration-300 flex flex-col ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="bg-white/20 rounded-xl p-2 flex-shrink-0">
              <Plane className="w-6 h-6" />
            </div>
            {!collapsed && (
              <div className="whitespace-nowrap">
                <h1 className="font-bold text-sm leading-tight">Airport Planning</h1>
                <p className="text-[10px] text-cyan-200">System</p>
              </div>
            )}
          </div>
          <button
            onClick={onToggle}
            className="p-1 hover:bg-white/10 rounded-lg transition hidden lg:block"
          >
            <ChevronLeft className={`w-5 h-5 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
          </button>
          {onMobileClose && (
            <button onClick={onMobileClose} className="p-1 hover:bg-white/10 rounded-lg lg:hidden">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Nav items */}
        <nav className="flex-1 py-4 overflow-y-auto">
          <ul className="space-y-1 px-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={onMobileClose}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                      isActive
                        ? 'bg-white/20 border-l-4 border-cyan-300 shadow-lg'
                        : 'hover:bg-white/10 border-l-4 border-transparent'
                    }`}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {!collapsed && (
                      <span className="text-sm font-medium truncate">{item.label}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div className="p-4 border-t border-white/10 text-[10px] text-white/50 text-center">
            Plan Smarter. Fly Safer.
          </div>
        )}
      </aside>
    </>
  );
}
