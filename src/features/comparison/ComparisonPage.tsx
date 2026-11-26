import React, { useState } from 'react';
import { BarChart3, Play, Cpu, Layers, Search, CheckCircle2, XCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { runStripsPlanner, runGoalStackPlanner, runUCS } from '../../lib/algorithms';
import { scenarios } from '../../data/scenarios';
import { PlanResult, GoalStackResult, UCSResult } from '../../types';

export default function ComparisonPage() {
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState(0);
  const scenario = scenarios[selectedScenarioIdx];

  const [stripsRes, setStripsRes] = useState<PlanResult | null>(null);
  const [goalStackRes, setGoalStackRes] = useState<GoalStackResult | null>(null);
  const [ucsRes, setUcsRes] = useState<UCSResult | null>(null);
  const [running, setRunning] = useState(false);

  const handleRunAll = () => {
    setRunning(true);
    setTimeout(() => {
      const s = runStripsPlanner(scenario.problem);
      const g = runGoalStackPlanner(scenario.problem);
      const u = runUCS(scenario.problem);

      setStripsRes(s);
      setGoalStackRes(g);
      setUcsRes(u);
      setRunning(false);
    }, 150);
  };

  const chartData = [
    {
      metric: 'Total Cost',
      STRIPS: stripsRes?.totalCost || 0,
      'Goal-Stack': goalStackRes?.totalCost || 0,
      UCS: ucsRes?.totalCost || 0,
    },
    {
      metric: 'Plan Length',
      STRIPS: stripsRes?.plan.length || 0,
      'Goal-Stack': goalStackRes?.plan.length || 0,
      UCS: ucsRes?.plan.length || 0,
    },
    {
      metric: 'Time (ms)',
      STRIPS: Number((stripsRes?.executionTimeMs || 0).toFixed(1)),
      'Goal-Stack': Number((goalStackRes?.executionTimeMs || 0).toFixed(1)),
      UCS: Number((ucsRes?.executionTimeMs || 0).toFixed(1)),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-2.5">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Algorithm Comparison</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Benchmarking STRIPS vs. Goal-Stack vs. Uniform Cost Search</p>
          </div>
        </div>
      </div>

      {/* Controller */}
      <div className="flex flex-wrap items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
        <div>
          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 block mb-1">Scenario to Benchmark</label>
          <select
            value={selectedScenarioIdx}
            onChange={(e) => {
              setSelectedScenarioIdx(Number(e.target.value));
              setStripsRes(null);
              setGoalStackRes(null);
              setUcsRes(null);
            }}
            className="px-3 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-sm text-gray-700 dark:text-gray-200"
          >
            {scenarios.map((s, idx) => (
              <option key={s.id} value={idx}>{s.name}</option>
            ))}
          </select>
        </div>

        <button
          onClick={handleRunAll}
          disabled={running}
          className="mt-5 flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition disabled:opacity-50"
        >
          <Play className="w-4 h-4" /> {running ? 'Benchmarking...' : 'Execute All 3 Algorithms'}
        </button>
      </div>

      {/* Comparison Grid & Metrics */}
      {stripsRes && goalStackRes && ucsRes && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            {/* STRIPS Card */}
            <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border-t-4 border-indigo-500">
              <div className="flex items-center gap-2 mb-3">
                <Cpu className="w-5 h-5 text-indigo-500" />
                <h3 className="font-bold text-gray-800 dark:text-white">STRIPS</h3>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b dark:border-slate-700">
                  <span className="text-gray-500">Status</span>
                  <span className="font-bold text-emerald-600">{stripsRes.success ? 'Success' : 'Failed'}</span>
                </div>
                <div className="flex justify-between py-1 border-b dark:border-slate-700">
                  <span className="text-gray-500">Total Cost</span>
                  <span className="font-bold">{stripsRes.totalCost}</span>
                </div>
                <div className="flex justify-between py-1 border-b dark:border-slate-700">
                  <span className="text-gray-500">Actions Count</span>
                  <span className="font-bold">{stripsRes.plan.length}</span>
                </div>
                <div className="flex justify-between py-1 border-b dark:border-slate-700">
                  <span className="text-gray-500">Explored States</span>
                  <span className="font-bold">{stripsRes.exploredStates}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-500">Time (ms)</span>
                  <span className="font-bold">{stripsRes.executionTimeMs.toFixed(2)} ms</span>
                </div>
              </div>
            </div>

            {/* Goal-Stack Card */}
            <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border-t-4 border-purple-500">
              <div className="flex items-center gap-2 mb-3">
                <Layers className="w-5 h-5 text-purple-500" />
                <h3 className="font-bold text-gray-800 dark:text-white">Goal-Stack Planning</h3>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b dark:border-slate-700">
                  <span className="text-gray-500">Status</span>
                  <span className="font-bold text-emerald-600">{goalStackRes.success ? 'Success' : 'Failed'}</span>
                </div>
                <div className="flex justify-between py-1 border-b dark:border-slate-700">
                  <span className="text-gray-500">Total Cost</span>
                  <span className="font-bold">{goalStackRes.totalCost}</span>
                </div>
                <div className="flex justify-between py-1 border-b dark:border-slate-700">
                  <span className="text-gray-500">Actions Count</span>
                  <span className="font-bold">{goalStackRes.plan.length}</span>
                </div>
                <div className="flex justify-between py-1 border-b dark:border-slate-700">
                  <span className="text-gray-500">Stack Steps</span>
                  <span className="font-bold">{goalStackRes.snapshots.length}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-500">Time (ms)</span>
                  <span className="font-bold">{goalStackRes.executionTimeMs.toFixed(2)} ms</span>
                </div>
              </div>
            </div>

            {/* UCS Card */}
            <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border-t-4 border-cyan-500">
              <div className="flex items-center gap-2 mb-3">
                <Search className="w-5 h-5 text-cyan-500" />
                <h3 className="font-bold text-gray-800 dark:text-white">Uniform Cost Search</h3>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b dark:border-slate-700">
                  <span className="text-gray-500">Status</span>
                  <span className="font-bold text-emerald-600">{ucsRes.success ? 'Optimal' : 'Failed'}</span>
                </div>
                <div className="flex justify-between py-1 border-b dark:border-slate-700">
                  <span className="text-gray-500">Total Cost</span>
                  <span className="font-bold text-cyan-600">{ucsRes.totalCost}</span>
                </div>
                <div className="flex justify-between py-1 border-b dark:border-slate-700">
                  <span className="text-gray-500">Actions Count</span>
                  <span className="font-bold">{ucsRes.plan.length}</span>
                </div>
                <div className="flex justify-between py-1 border-b dark:border-slate-700">
                  <span className="text-gray-500">Explored States</span>
                  <span className="font-bold">{ucsRes.exploredStates}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-500">Time (ms)</span>
                  <span className="font-bold">{ucsRes.executionTimeMs.toFixed(2)} ms</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bar Chart Visualization */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
            <h3 className="font-bold text-gray-800 dark:text-white mb-4">Performance Metrics Comparison</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="metric" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="STRIPS" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Goal-Stack" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="UCS" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
