import React, { useState, useEffect } from 'react';
import { FileText, Download, Trash2, Clock, CheckCircle2 } from 'lucide-react';
import { getHistory, clearHistory } from '../../services/storage';
import { exportPlanningReport } from '../../services/exportService';
import { PlanningHistoryEntry } from '../../types';

export default function ReportsPage() {
  const [history, setHistory] = useState<PlanningHistoryEntry[]>([]);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleClear = () => {
    if (confirm('Clear all local planning history?')) {
      clearHistory();
      setHistory([]);
    }
  };

  const handleExportSample = (entry: PlanningHistoryEntry) => {
    exportPlanningReport(entry.scenarioName, entry.algorithm.toUpperCase(), {
      success: entry.success,
      plan: [],
      totalCost: entry.totalCost,
      exploredStates: 0,
      executionTimeMs: entry.executionTimeMs,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-2.5">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Reports & History</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">View simulation audit trail, download plan reports</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-500">
          Showing {history.length} recent executions
        </span>
        {history.length > 0 && (
          <button
            onClick={handleClear}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition"
          >
            <Trash2 className="w-4 h-4" /> Clear History
          </button>
        )}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
        {history.length === 0 ? (
          <div className="p-12 text-center text-sm text-gray-400 italic">
            No planning runs logged yet. Execute plans in the Workspace or Algorithms tab to view records here.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-700/50 text-gray-500 border-b dark:border-slate-700">
                <tr>
                  <th className="p-4 font-semibold">Timestamp</th>
                  <th className="p-4 font-semibold">Scenario</th>
                  <th className="p-4 font-semibold">Algorithm</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Cost</th>
                  <th className="p-4 font-semibold">Actions</th>
                  <th className="p-4 font-semibold">Time</th>
                  <th className="p-4 font-semibold text-right">Export</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-slate-700">
                {history.map((h) => (
                  <tr key={h.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20">
                    <td className="p-4 text-gray-500">{new Date(h.timestamp).toLocaleTimeString()}</td>
                    <td className="p-4 font-medium text-gray-800 dark:text-white">{h.scenarioName}</td>
                    <td className="p-4 font-mono uppercase text-indigo-600 dark:text-indigo-400 font-bold">{h.algorithm}</td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                        SUCCESS
                      </span>
                    </td>
                    <td className="p-4 font-bold">{h.totalCost}</td>
                    <td className="p-4">{h.stepsCount}</td>
                    <td className="p-4">{h.executionTimeMs.toFixed(1)} ms</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleExportSample(h)}
                        className="p-1.5 text-gray-500 hover:text-indigo-600 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition"
                        title="Download text report"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
