import React, { useState } from 'react';
import { Wrench, Play, Pause, SkipForward, RotateCcw, FastForward, CheckCircle2 } from 'lucide-react';
import { runStripsPlanner, runGoalStackPlanner, runUCS } from '../../lib/algorithms';
import { scenarios } from '../../data/scenarios';
import { useSimulation } from '../../hooks/useSimulation';
import { addHistoryEntry } from '../../services/storage';
import { AlgorithmType, PlanStep } from '../../types';

export default function WorkspacePage() {
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState(0);
  const [selectedAlgo, setSelectedAlgo] = useState<AlgorithmType>('strips');
  const scenario = scenarios[selectedScenarioIdx];

  const { simState, loadPlan, play, pause, reset, stepForward, executeAll, setSpeed } = useSimulation();

  const handleRunPlanning = () => {
    let generatedPlan: PlanStep[] = [];
    let cost = 0;
    let time = 0;

    if (selectedAlgo === 'strips') {
      const res = runStripsPlanner(scenario.problem);
      generatedPlan = res.plan;
      cost = res.totalCost;
      time = res.executionTimeMs;
    } else if (selectedAlgo === 'goal-stack') {
      const res = runGoalStackPlanner(scenario.problem);
      generatedPlan = res.plan;
      cost = res.totalCost;
      time = res.executionTimeMs;
    } else {
      const res = runUCS(scenario.problem);
      generatedPlan = res.plan;
      cost = res.totalCost;
      time = res.executionTimeMs;
    }

    loadPlan(generatedPlan, selectedAlgo);

    addHistoryEntry({
      id: Math.random().toString(),
      timestamp: new Date(),
      scenarioName: scenario.name,
      algorithm: selectedAlgo,
      success: generatedPlan.length > 0,
      totalCost: cost,
      stepsCount: generatedPlan.length,
      executionTimeMs: time,
    });
  };

  const currentStepData =
    simState.currentStep > 0 && simState.plan.length >= simState.currentStep
      ? simState.plan[simState.currentStep - 1]
      : null;

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-xl p-2.5">
            <Wrench className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Planning Workspace</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Unified sandbox to configure, plan and step-by-step simulate</p>
          </div>
        </div>
      </div>

      {/* Configuration Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 block mb-2">1. Select Scenario</label>
          <select
            value={selectedScenarioIdx}
            onChange={(e) => {
              setSelectedScenarioIdx(Number(e.target.value));
              reset();
            }}
            className="w-full px-3 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-sm font-medium text-gray-700 dark:text-gray-200"
          >
            {scenarios.map((s, idx) => (
              <option key={s.id} value={idx}>{s.name} ({s.difficulty})</option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-2">{scenario.description}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 block mb-2">2. Choose Algorithm</label>
          <div className="grid grid-cols-3 gap-2">
            {(['strips', 'goal-stack', 'ucs'] as AlgorithmType[]).map((algo) => (
              <button
                key={algo}
                onClick={() => {
                  setSelectedAlgo(algo);
                  reset();
                }}
                className={`py-2 px-3 text-xs font-bold rounded-xl border transition ${
                  selectedAlgo === algo
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                    : 'bg-gray-50 dark:bg-slate-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-600'
                }`}
              >
                {algo.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            onClick={handleRunPlanning}
            className="w-full mt-4 py-2.5 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition"
          >
            Generate & Load Plan
          </button>
        </div>
      </div>

      {/* Simulator Controls & Timeline */}
      {simState.plan.length > 0 && (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b dark:border-slate-700 pb-4">
            <div>
              <h3 className="font-bold text-gray-800 dark:text-white">Plan Execution Engine</h3>
              <p className="text-xs text-gray-500">
                Step {simState.currentStep} of {simState.totalSteps} · Status: <span className="font-semibold uppercase">{simState.status}</span>
              </p>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-2">
              <button onClick={reset} className="p-2.5 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-gray-200" title="Reset">
                <RotateCcw className="w-4 h-4 text-gray-700 dark:text-gray-300" />
              </button>
              {simState.status === 'running' ? (
                <button onClick={pause} className="px-4 py-2 bg-amber-500 text-white rounded-lg flex items-center gap-1.5 text-xs font-bold">
                  <Pause className="w-4 h-4" /> Pause
                </button>
              ) : (
                <button onClick={play} disabled={simState.status === 'completed'} className="px-4 py-2 bg-emerald-600 text-white rounded-lg flex items-center gap-1.5 text-xs font-bold disabled:opacity-50">
                  <Play className="w-4 h-4" /> Play
                </button>
              )}
              <button onClick={stepForward} disabled={simState.status === 'completed'} className="p-2.5 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-gray-200" title="Step Forward">
                <SkipForward className="w-4 h-4 text-gray-700 dark:text-gray-300" />
              </button>
              <button onClick={executeAll} className="p-2.5 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-gray-200" title="Execute All">
                <FastForward className="w-4 h-4 text-gray-700 dark:text-gray-300" />
              </button>
            </div>
          </div>

          {/* Action List Progression */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-gray-400">Actions Sequence</h4>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {simState.plan.map((step, idx) => {
                  const isDone = idx < simState.currentStep;
                  const isCurrent = idx === simState.currentStep - 1;
                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border text-xs font-mono transition-all flex items-center justify-between ${
                        isCurrent
                          ? 'bg-indigo-600 text-white border-indigo-700 shadow-md ring-2 ring-indigo-300'
                          : isDone
                          ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-300 border-emerald-200'
                          : 'bg-gray-50 dark:bg-slate-700/40 text-gray-400 border-gray-200 dark:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{idx + 1}.</span>
                        <span>{step.action.name}</span>
                      </div>
                      <span className="text-[10px] opacity-80">Cost: {step.action.cost}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Current Active Step Details */}
            <div className="bg-slate-50 dark:bg-slate-700/30 p-5 rounded-2xl border border-slate-200 dark:border-slate-600">
              <h4 className="text-xs font-bold uppercase text-gray-400 mb-2">Live Execution State</h4>
              {currentStepData ? (
                <div className="space-y-3">
                  <div>
                    <span className="text-xs text-gray-500">Action:</span>
                    <p className="font-mono font-bold text-sm text-indigo-600 dark:text-indigo-400">{currentStepData.action.name}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">State After Execution:</span>
                    <div className="space-y-1 mt-1 max-h-48 overflow-y-auto">
                      {currentStepData.stateAfter.map((pred, i) => (
                        <div key={i} className="text-xs font-mono bg-white dark:bg-slate-800 px-2.5 py-1 rounded border border-gray-200 dark:border-slate-700">
                          {pred}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-gray-400 italic py-10 text-center">
                  Click 'Play' or 'Step Forward' to begin execution
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
