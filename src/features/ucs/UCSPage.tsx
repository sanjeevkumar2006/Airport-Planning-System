import React, { useState } from 'react';
import { Search, Play, RotateCcw, AlertCircle, CheckCircle2, ChevronRight, TrendingDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { runUCS } from '../../lib/algorithms';
import { scenarios } from '../../data/scenarios';
import { StripsProblem, UCSResult } from '../../types';

export default function UCSPage() {
  const [selectedScenario, setSelectedScenario] = useState(0);
  const [problem] = useState<StripsProblem>(() => JSON.parse(JSON.stringify(scenarios[0].problem)));
  const [result, setResult] = useState<UCSResult | null>(null);
  const [running, setRunning] = useState(false);

  const activeProblem = scenarios[selectedScenario].problem;

  const handleRun = () => {
    setRunning(true);
    setTimeout(() => {
      const res = runUCS(activeProblem);
      setResult(res);
      setRunning(false);
    }, 100);
  };

  const chartData =
    result?.searchSteps.map((s, idx) => ({
      step: idx + 1,
      cost: s.currentNode.cost,
      frontier: s.frontier.length,
    })) || [];

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl p-2.5">
            <Search className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Uniform Cost Search (UCS)</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Guaranteed lowest-total-cost path finding using a priority queue</p>
          </div>
        </div>
        <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-xl p-4 mt-3 text-sm text-cyan-800 dark:text-cyan-300">
          <strong>Uniform Cost Search</strong> expands states ordered strictly by cumulative path cost <code>g(n)</code>. Using a min-heap priority queue, it is mathematically guaranteed to find the cheapest sequence of airport actions.
        </div>
      </div>

      {/* Control Strip */}
      <div className="flex flex-wrap items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
        <div>
          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 block mb-1">Airport Scenario</label>
          <select
            value={selectedScenario}
            onChange={(e) => {
              setSelectedScenario(Number(e.target.value));
              setResult(null);
            }}
            className="px-3 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-sm text-gray-700 dark:text-gray-200"
          >
            {scenarios.map((s, idx) => (
              <option key={s.id} value={idx}>{s.name} ({s.difficulty})</option>
            ))}
          </select>
        </div>

        <button
          onClick={handleRun}
          disabled={running}
          className="mt-5 flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-medium shadow-md hover:shadow-lg transition disabled:opacity-50"
        >
          <Play className="w-4 h-4" /> {running ? 'Searching...' : 'Run Uniform Cost Search'}
        </button>

        <button
          onClick={() => setResult(null)}
          className="mt-5 flex items-center gap-1.5 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-xl transition"
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>

      {/* Action Costs Table */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
        <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-3">Domain Action Costs (Simulation Weights)</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {activeProblem.actions.map((act) => (
            <div key={act.name} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600">
              <div className="text-xs font-bold text-gray-800 dark:text-white truncate">{act.name}</div>
              <div className="text-sm font-extrabold text-cyan-600 dark:text-cyan-400 mt-1">Cost: {act.cost}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Search Output */}
      {result && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border-l-4 border-cyan-500">
              <span className="text-xs text-gray-500">Optimal Path Cost</span>
              <p className="text-2xl font-black text-cyan-600 dark:text-cyan-400">{result.totalCost}</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border-l-4 border-emerald-500">
              <span className="text-xs text-gray-500">Plan Actions</span>
              <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{result.plan.length}</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border-l-4 border-indigo-500">
              <span className="text-xs text-gray-500">States Explored</span>
              <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{result.exploredStates}</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border-l-4 border-purple-500">
              <span className="text-xs text-gray-500">Execution Time</span>
              <p className="text-2xl font-black text-purple-600 dark:text-purple-400">{result.executionTimeMs.toFixed(2)} ms</p>
            </div>
          </div>

          {/* Optimal Path Pipeline */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
            <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Optimal Lowest-Cost Action Plan
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-3 py-2 bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 font-bold text-xs rounded-xl">
                START (g=0)
              </div>
              {result.plan.map((step, idx) => (
                <React.Fragment key={idx}>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                  <div className="p-3 bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-200 dark:border-cyan-800 rounded-xl text-xs font-mono">
                    <span className="font-bold text-cyan-800 dark:text-cyan-300">{step.action.name}</span>
                    <span className="ml-2 text-[10px] bg-cyan-600 text-white px-1.5 py-0.5 rounded">+{step.action.cost}</span>
                  </div>
                </React.Fragment>
              ))}
              <ChevronRight className="w-4 h-4 text-gray-400" />
              <div className="px-3 py-2 bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-sm">
                GOAL REACHED (Total: {result.totalCost})
              </div>
            </div>
          </div>

          {/* Search Cost Progression Chart */}
          {chartData.length > 1 && (
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
              <h3 className="font-bold text-gray-800 dark:text-white mb-2">Cost Expansion Progression</h3>
              <p className="text-xs text-gray-500 mb-4">Cumulative path cost g(n) of each expanded node</p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                    <XAxis dataKey="step" label={{ value: 'Search Step', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Cost g(n)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="cost" stroke="#06b6d4" strokeWidth={3} dot={{ r: 4 }} name="Expanded Node Cost" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
