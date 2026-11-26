import React, { useState } from 'react';
import { Cpu, Play, RotateCcw, Plus, Trash2, ChevronDown, ChevronRight, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { runStripsPlanner } from '../../lib/algorithms';
import { scenarios } from '../../data/scenarios';
import { StripsProblem, PlanResult, StripsAction, Predicate } from '../../types';

export default function StripsPage() {
  const [selectedScenario, setSelectedScenario] = useState(0);
  const [problem, setProblem] = useState<StripsProblem>(() => JSON.parse(JSON.stringify(scenarios[0].problem)));
  const [result, setResult] = useState<PlanResult | null>(null);
  const [running, setRunning] = useState(false);
  const [expandedAction, setExpandedAction] = useState<number | null>(null);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const [newPredicate, setNewPredicate] = useState('');
  const [newGoalPredicate, setNewGoalPredicate] = useState('');
  const [activeTab, setActiveTab] = useState<'initial' | 'goal' | 'actions'>('initial');

  const handleScenarioChange = (idx: number) => {
    setSelectedScenario(idx);
    setProblem(JSON.parse(JSON.stringify(scenarios[idx].problem)));
    setResult(null);
  };

  const handleRun = () => {
    setRunning(true);
    setResult(null);
    // Use setTimeout to allow UI to update
    setTimeout(() => {
      const r = runStripsPlanner(problem);
      setResult(r);
      setRunning(false);
    }, 100);
  };

  const handleReset = () => {
    setProblem(JSON.parse(JSON.stringify(scenarios[selectedScenario].problem)));
    setResult(null);
  };

  const addPredicate = (target: 'initial' | 'goal') => {
    const val = target === 'initial' ? newPredicate : newGoalPredicate;
    if (!val.trim()) return;
    setProblem((p) => ({
      ...p,
      [target === 'initial' ? 'initialState' : 'goalState']: [...(target === 'initial' ? p.initialState : p.goalState), val.trim()],
    }));
    if (target === 'initial') setNewPredicate('');
    else setNewGoalPredicate('');
  };

  const removePredicate = (target: 'initial' | 'goal', idx: number) => {
    setProblem((p) => {
      const key = target === 'initial' ? 'initialState' : 'goalState';
      const arr = [...p[key]];
      arr.splice(idx, 1);
      return { ...p, [key]: arr };
    });
  };

  const predToString = (p: Predicate) => `${p.name}(${p.args.join(', ')})`;

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-2.5">
            <Cpu className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">STRIPS Planning Engine</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Stanford Research Institute Problem Solver</p>
          </div>
        </div>
        <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-4 mt-3 text-sm text-indigo-700 dark:text-indigo-300">
          <strong>STRIPS</strong> represents planning problems using <strong>preconditions</strong>, <strong>add effects</strong>, and <strong>delete effects</strong>. 
          Actions can only execute when all preconditions are satisfied. The planner searches forward through the state space to find a sequence of actions that achieves the goal.
        </div>
      </div>

      {/* Scenario Selector */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <label className="font-medium text-gray-700 dark:text-gray-200">Scenario:</label>
        <select
          value={selectedScenario}
          onChange={(e) => handleScenarioChange(Number(e.target.value))}
          className="px-4 py-2 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-200"
        >
          {scenarios.map((s, i) => (
            <option key={s.id} value={i}>{s.name}</option>
          ))}
        </select>
        <button onClick={handleReset} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-xl transition">
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>

      {/* Editor Tabs */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden">
        <div className="flex border-b dark:border-slate-700">
          {(['initial', 'goal', 'actions'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-3 text-sm font-medium transition ${
                activeTab === tab
                  ? 'border-b-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/10'
                  : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
              }`}
            >
              {tab === 'initial' ? 'Initial State' : tab === 'goal' ? 'Goal State' : 'Actions'}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* Initial State Tab */}
          {activeTab === 'initial' && (
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Initial State Predicates</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {problem.initialState.map((pred, i) => (
                  <span key={i} className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-lg text-sm font-mono">
                    {pred}
                    <button onClick={() => removePredicate('initial', i)} className="ml-1 hover:text-red-500">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={newPredicate}
                  onChange={(e) => setNewPredicate(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addPredicate('initial')}
                  placeholder="e.g., AircraftAtGate(Flight101, GateA)"
                  className="flex-1 px-4 py-2 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-sm text-gray-700 dark:text-gray-200"
                />
                <button onClick={() => addPredicate('initial')} className="px-4 py-2 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition text-sm flex items-center gap-1">
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
            </div>
          )}

          {/* Goal State Tab */}
          {activeTab === 'goal' && (
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Goal State Predicates</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {problem.goalState.map((pred, i) => (
                  <span key={i} className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-lg text-sm font-mono">
                    {pred}
                    <button onClick={() => removePredicate('goal', i)} className="ml-1 hover:text-red-500">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={newGoalPredicate}
                  onChange={(e) => setNewGoalPredicate(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addPredicate('goal')}
                  placeholder="e.g., AircraftDeparted(Flight101)"
                  className="flex-1 px-4 py-2 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-sm text-gray-700 dark:text-gray-200"
                />
                <button onClick={() => addPredicate('goal')} className="px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition text-sm flex items-center gap-1">
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
            </div>
          )}

          {/* Actions Tab */}
          {activeTab === 'actions' && (
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Planning Actions ({problem.actions.length})</h3>
              <div className="space-y-2">
                {problem.actions.map((action, i) => (
                  <div key={i} className="border dark:border-slate-600 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setExpandedAction(expandedAction === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-700 transition text-left"
                    >
                      <div className="flex items-center gap-3">
                        {expandedAction === i ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
                        <span className="font-medium text-gray-800 dark:text-white">{action.name}</span>
                        <span className="text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full">
                          Cost: {action.cost}
                        </span>
                      </div>
                    </button>
                    {expandedAction === i && (
                      <div className="px-4 pb-4 space-y-3 border-t dark:border-slate-600 pt-3">
                        <div>
                          <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Preconditions</h4>
                          <div className="flex flex-wrap gap-1">
                            {action.preconditions.map((p, j) => (
                              <span key={j} className="px-2 py-0.5 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300 rounded text-xs font-mono">
                                {predToString(p)}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-green-600 uppercase mb-1">Add Effects</h4>
                          <div className="flex flex-wrap gap-1">
                            {action.addEffects.map((p, j) => (
                              <span key={j} className="px-2 py-0.5 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded text-xs font-mono">
                                + {predToString(p)}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-red-600 uppercase mb-1">Delete Effects</h4>
                          <div className="flex flex-wrap gap-1">
                            {action.deleteEffects.length > 0 ? action.deleteEffects.map((p, j) => (
                              <span key={j} className="px-2 py-0.5 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded text-xs font-mono">
                                − {predToString(p)}
                              </span>
                            )) : (
                              <span className="text-xs text-gray-400">None</span>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Execution */}
      <div className="flex gap-4">
        <button
          onClick={handleRun}
          disabled={running}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-medium shadow-lg shadow-indigo-500/30 hover:shadow-xl transition disabled:opacity-50"
        >
          <Play className="w-5 h-5" /> {running ? 'Running...' : 'Run STRIPS Planner'}
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-4">
          {/* Summary */}
          <div className={`rounded-2xl p-6 shadow-lg ${result.success ? 'bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-700' : 'bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border border-red-200 dark:border-red-700'}`}>
            <div className="flex items-center gap-3 mb-4">
              {result.success ? <CheckCircle2 className="w-6 h-6 text-green-500" /> : <XCircle className="w-6 h-6 text-red-500" />}
              <h3 className="text-lg font-bold text-gray-800 dark:text-white">{result.success ? 'Plan Found!' : 'Planning Failed'}</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-gray-500">Total Cost</p>
                <p className="text-xl font-bold text-gray-800 dark:text-white">{result.totalCost}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Steps</p>
                <p className="text-xl font-bold text-gray-800 dark:text-white">{result.plan.length}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Explored States</p>
                <p className="text-xl font-bold text-gray-800 dark:text-white">{result.exploredStates}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Time</p>
                <p className="text-xl font-bold text-gray-800 dark:text-white">{result.executionTimeMs.toFixed(2)} ms</p>
              </div>
            </div>
            {result.error && <p className="mt-3 text-sm text-red-600 dark:text-red-400"><AlertCircle className="w-4 h-4 inline mr-1" />{result.error}</p>}
          </div>

          {/* Step-by-step Plan */}
          {result.plan.length > 0 && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
              <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Action Sequence</h3>
              <div className="space-y-3">
                {result.plan.map((step, i) => (
                  <div key={i} className="border dark:border-slate-600 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setExpandedStep(expandedStep === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-700 transition text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 bg-indigo-500 text-white rounded-lg flex items-center justify-center text-sm font-bold">{i + 1}</span>
                        <span className="font-medium text-gray-800 dark:text-white">{step.action.name}</span>
                        <span className="text-xs text-gray-500">Cost: {step.action.cost}</span>
                      </div>
                      {expandedStep === i ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
                    </button>
                    {expandedStep === i && (
                      <div className="px-4 pb-4 grid md:grid-cols-2 gap-4 border-t dark:border-slate-600 pt-3">
                        <div>
                          <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">State Before</h4>
                          <div className="space-y-1">
                            {step.stateBefore.map((s, j) => (
                              <div key={j} className="text-xs font-mono text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-slate-700 px-2 py-1 rounded">{s}</div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">State After</h4>
                          <div className="space-y-1">
                            {step.stateAfter.map((s, j) => {
                              const isNew = !step.stateBefore.includes(s);
                              return (
                                <div key={j} className={`text-xs font-mono px-2 py-1 rounded ${isNew ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 font-semibold' : 'bg-gray-50 dark:bg-slate-700 text-gray-600 dark:text-gray-400'}`}>
                                  {isNew && '+ '}{s}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* State Transition Visualizer */}
          {result.plan.length > 0 && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
              <h3 className="font-semibold text-gray-800 dark:text-white mb-4">State Transition Flow</h3>
              <div className="flex items-start gap-2 overflow-x-auto pb-4">
                {/* Initial state */}
                <div className="flex-shrink-0 w-40 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-xl p-3">
                  <p className="text-xs font-semibold text-blue-600 mb-1">Initial State</p>
                  {problem.initialState.slice(0, 3).map((s, i) => (
                    <p key={i} className="text-[10px] font-mono text-blue-700 dark:text-blue-300 truncate">{s}</p>
                  ))}
                  {problem.initialState.length > 3 && <p className="text-[10px] text-blue-400">+{problem.initialState.length - 3} more</p>}
                </div>

                {result.plan.map((step, i) => (
                  <React.Fragment key={i}>
                    <div className="flex-shrink-0 flex flex-col items-center justify-center px-2">
                      <div className="text-[10px] font-medium text-indigo-600 dark:text-indigo-400 text-center max-w-20">{step.action.name}</div>
                      <div className="text-indigo-400">→</div>
                      <div className="text-[10px] text-gray-400">cost {step.action.cost}</div>
                    </div>
                    <div className={`flex-shrink-0 w-40 rounded-xl p-3 border ${i === result.plan.length - 1 ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700' : 'bg-gray-50 dark:bg-slate-700 border-gray-200 dark:border-slate-600'}`}>
                      <p className="text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1 flex items-center gap-1">
                        State {i + 1}
                        {i === result.plan.length - 1 && <CheckCircle2 className="w-3 h-3 text-green-500" />}
                      </p>
                      {step.stateAfter.slice(0, 3).map((s, j) => (
                        <p key={j} className="text-[10px] font-mono text-gray-600 dark:text-gray-400 truncate">{s}</p>
                      ))}
                      {step.stateAfter.length > 3 && <p className="text-[10px] text-gray-400">+{step.stateAfter.length - 3} more</p>}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
