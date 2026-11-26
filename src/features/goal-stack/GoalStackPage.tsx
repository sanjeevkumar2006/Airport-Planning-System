import React, { useState } from 'react';
import { Layers, Play, RotateCcw, ChevronLeft, ChevronRight, CheckCircle2, XCircle, AlertCircle, ArrowDown } from 'lucide-react';
import { runGoalStackPlanner } from '../../lib/algorithms';
import { scenarios } from '../../data/scenarios';
import { StripsProblem, GoalStackResult, GoalStackSnapshot, StackItem } from '../../types';

export default function GoalStackPage() {
  const [selectedScenario, setSelectedScenario] = useState(0);
  const [problem, setProblem] = useState<StripsProblem>(() => JSON.parse(JSON.stringify(scenarios[0].problem)));
  const [result, setResult] = useState<GoalStackResult | null>(null);
  const [currentSnapshotIdx, setCurrentSnapshotIdx] = useState(0);
  const [running, setRunning] = useState(false);

  const handleScenarioChange = (idx: number) => {
    setSelectedScenario(idx);
    setProblem(JSON.parse(JSON.stringify(scenarios[idx].problem)));
    setResult(null);
    setCurrentSnapshotIdx(0);
  };

  const handleRun = () => {
    setRunning(true);
    setTimeout(() => {
      const res = runGoalStackPlanner(problem);
      setResult(res);
      setCurrentSnapshotIdx(res.snapshots.length - 1);
      setRunning(false);
    }, 100);
  };

  const currentSnapshot: GoalStackSnapshot | null =
    result && result.snapshots.length > 0 ? result.snapshots[currentSnapshotIdx] : null;

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl p-2.5">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Goal-Stack Planning</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Backward-chaining planner with live stack decomposition visualization</p>
          </div>
        </div>
        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4 mt-3 text-sm text-purple-700 dark:text-purple-300">
          <strong>Goal-Stack Planning</strong> pushes the main goal onto a LIFO stack. Goals are recursively decomposed into subgoals by selecting actions whose add-effects satisfy them, pushing action preconditions onto the stack until satisfied in the current state.
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
        <div>
          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 block mb-1">Select Scenario</label>
          <select
            value={selectedScenario}
            onChange={(e) => handleScenarioChange(Number(e.target.value))}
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
          className="mt-5 flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-medium shadow-md hover:shadow-lg transition disabled:opacity-50"
        >
          <Play className="w-4 h-4" /> {running ? 'Planning...' : 'Run Goal-Stack Planner'}
        </button>

        <button
          onClick={() => {
            setResult(null);
            setCurrentSnapshotIdx(0);
          }}
          className="mt-5 flex items-center gap-1.5 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-xl transition"
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>

      {/* Goals & Initial State Summary */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
          <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">Initial State Predicates</h3>
          <div className="flex flex-wrap gap-1.5">
            {problem.initialState.map((p, i) => (
              <span key={i} className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-mono rounded-md">
                {p}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
          <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">Goal State (Target)</h3>
          <div className="flex flex-wrap gap-1.5">
            {problem.goalState.map((g, i) => (
              <span key={i} className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-mono rounded-md">
                {g}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Results & Live Stack Visualizer */}
      {result && currentSnapshot && (
        <div className="space-y-6">
          {/* Step Timeline / Snapshot Navigator */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentSnapshotIdx((prev) => Math.max(0, prev - 1))}
                disabled={currentSnapshotIdx === 0}
                className="p-2 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 disabled:opacity-40 transition"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Step {currentSnapshotIdx + 1} of {result.snapshots.length}
              </span>
              <button
                onClick={() => setCurrentSnapshotIdx((prev) => Math.min(result.snapshots.length - 1, prev + 1))}
                disabled={currentSnapshotIdx === result.snapshots.length - 1}
                className="p-2 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 disabled:opacity-40 transition"
              >
                <ChevronRight className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
            </div>

            <div className="text-sm text-gray-600 dark:text-gray-300 italic max-w-md text-right">
              {currentSnapshot.description}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* The Stack Box */}
            <div className="bg-gradient-to-b from-purple-50 to-indigo-50 dark:from-slate-800 dark:to-slate-900 p-5 rounded-2xl shadow-md border-2 border-purple-200 dark:border-purple-800">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-purple-600" /> Goal Stack (Top to Bottom)
                </h3>
                <span className="text-xs bg-purple-200 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200 px-2 py-0.5 rounded-full font-mono">
                  {currentSnapshot.stack.length} items
                </span>
              </div>

              <div className="space-y-2 max-h-[460px] overflow-y-auto p-1">
                {currentSnapshot.stack.length === 0 ? (
                  <div className="p-8 text-center text-sm text-gray-500 italic bg-white/70 dark:bg-slate-800/70 rounded-xl border border-dashed border-gray-300 dark:border-slate-700">
                    Stack is empty (All goals cleared)
                  </div>
                ) : (
                  [...currentSnapshot.stack].reverse().map((item, idx) => {
                    const isTop = idx === 0;
                    if (item.kind === 'action') {
                      return (
                        <div key={idx} className={`p-3 rounded-xl border font-mono text-xs shadow-sm transition-all ${isTop ? 'bg-emerald-500 text-white border-emerald-600 shadow-md ring-2 ring-emerald-300' : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 border-emerald-200'}`}>
                          <div className="font-bold text-[10px] uppercase opacity-75">{isTop ? '🔥 TOP ACTION TO EXECUTE' : 'ACTION'}</div>
                          <div className="font-semibold text-sm">{item.action.name}</div>
                          <div className="text-[10px] mt-1 opacity-90">Cost: {item.action.cost}</div>
                        </div>
                      );
                    } else if (item.kind === 'goal') {
                      return (
                        <div key={idx} className={`p-3 rounded-xl border font-mono text-xs shadow-sm transition-all ${isTop ? 'bg-purple-600 text-white border-purple-700 shadow-md ring-2 ring-purple-300' : 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 border-purple-200'}`}>
                          <div className="font-bold text-[10px] uppercase opacity-75">{isTop ? '🎯 TOP GOAL TO ACHIEVE' : 'SUBGOAL'}</div>
                          <div className="font-semibold text-xs">{item.predicate}</div>
                        </div>
                      );
                    } else {
                      return (
                        <div key={idx} className={`p-3 rounded-xl border font-mono text-xs shadow-sm transition-all ${isTop ? 'bg-indigo-600 text-white border-indigo-700 shadow-md ring-2 ring-indigo-300' : 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300 border-indigo-200'}`}>
                          <div className="font-bold text-[10px] uppercase opacity-75">{isTop ? '📦 TOP CONJUNCTION' : 'CONJUNCTION'}</div>
                          <div className="text-xs truncate">{item.predicates.join(' ∧ ')}</div>
                        </div>
                      );
                    }
                  })
                )}
              </div>
            </div>

            {/* Current State at this snapshot */}
            <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col">
              <h3 className="font-bold text-gray-800 dark:text-white mb-2">Current World State</h3>
              <p className="text-xs text-gray-500 mb-3">Live state of the airport at step {currentSnapshotIdx + 1}</p>
              <div className="flex-1 space-y-1.5 max-h-[420px] overflow-y-auto">
                {currentSnapshot.currentState.map((pred, i) => (
                  <div key={i} className="text-xs font-mono bg-slate-50 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-600">
                    {pred}
                  </div>
                ))}
              </div>
            </div>

            {/* Plan Execution Sequence So Far */}
            <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col">
              <h3 className="font-bold text-gray-800 dark:text-white mb-2">Generated Plan Sequence</h3>
              <p className="text-xs text-gray-500 mb-3">Actions executed up to this snapshot</p>
              <div className="flex-1 space-y-2 max-h-[420px] overflow-y-auto">
                {currentSnapshot.planSoFar.length === 0 ? (
                  <div className="p-6 text-center text-xs text-gray-400 italic">No actions executed yet</div>
                ) : (
                  currentSnapshot.planSoFar.map((actName, i) => (
                    <div key={i} className="flex items-center gap-2 p-2.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-300 rounded-xl border border-emerald-200 dark:border-emerald-800/40 text-xs font-mono">
                      <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">
                        {i + 1}
                      </span>
                      <span>{actName}</span>
                    </div>
                  ))
                )}
              </div>

              {/* Total cost & final result */}
              <div className="mt-4 pt-3 border-t dark:border-slate-700 flex justify-between items-center text-xs">
                <span className="text-gray-500">Total Plan Cost:</span>
                <span className="font-bold text-sm text-purple-600 dark:text-purple-400">{result.totalCost}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
