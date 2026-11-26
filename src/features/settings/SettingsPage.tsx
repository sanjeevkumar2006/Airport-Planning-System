import React from 'react';
import { Settings, Sun, Moon, Trash2, Info, Shield } from 'lucide-react';
import { clearHistory } from '../../services/storage';

interface SettingsPageProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function SettingsPage({ theme, onToggleTheme }: SettingsPageProps) {
  const handleClearAll = () => {
    if (confirm('Clear all stored simulation state and history?')) {
      clearHistory();
      localStorage.clear();
      alert('All local storage cleared.');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up max-w-2xl">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-gradient-to-br from-slate-600 to-slate-800 rounded-xl p-2.5">
            <Settings className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Settings</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Theme preferences, storage controls, and system info</p>
          </div>
        </div>
      </div>

      {/* Theme Card */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 space-y-4">
        <h3 className="font-bold text-sm text-gray-700 dark:text-gray-300">Appearance Mode</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {theme === 'dark' ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
            <div>
              <p className="text-sm font-semibold text-gray-800 dark:text-white">
                {theme === 'dark' ? 'Dark Mode Active' : 'Light Mode Active'}
              </p>
              <p className="text-xs text-gray-500">Toggle between day and night visual themes</p>
            </div>
          </div>
          <button
            onClick={onToggleTheme}
            className="px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-200 transition"
          >
            Switch to {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>

      {/* Data Controls */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 space-y-4">
        <h3 className="font-bold text-sm text-gray-700 dark:text-gray-300">Storage & Reset</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-800 dark:text-white">Reset Local Simulation Data</p>
            <p className="text-xs text-gray-500">Wipe history, quiz scores, and cached configurations</p>
          </div>
          <button
            onClick={handleClearAll}
            className="flex items-center gap-1.5 px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl text-xs font-bold transition"
          >
            <Trash2 className="w-4 h-4" /> Reset All
          </button>
        </div>
      </div>

      {/* About Box */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 space-y-3">
        <h3 className="font-bold text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
          <Info className="w-4 h-4 text-indigo-500" /> About Airport Planning System
        </h3>
        <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
          <strong>Airport Planning System – Intelligent Airport Operations Planner</strong> is an educational artificial intelligence planning simulator. It showcases forward STRIPS state-space planning, backward Goal-Stack planning with dynamic subgoal decomposition, and Uniform Cost Search with priority queue optimality.
        </p>
        <p className="text-[11px] text-gray-400">
          Tagline: Plan Smarter. Fly Safer. Optimize Every Move. · Simulated Environment
        </p>
      </div>
    </div>
  );
}
