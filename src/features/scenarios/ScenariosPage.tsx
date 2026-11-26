import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, ChevronRight, CheckCircle2 } from 'lucide-react';
import { scenarios } from '../../data/scenarios';

export default function ScenariosPage() {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Prebuilt Airport Scenarios</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Realistic airport operation challenges configured with initial predicates, goal states, and valid domain actions.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {scenarios.map((sc) => {
          const badgeColor =
            sc.difficulty === 'beginner'
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
              : sc.difficulty === 'intermediate'
              ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
              : 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300';

          return (
            <div key={sc.id} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Plane className="w-5 h-5 text-indigo-500" />
                    <h3 className="font-bold text-lg text-gray-800 dark:text-white">{sc.name}</h3>
                  </div>
                  <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full ${badgeColor}`}>
                    {sc.difficulty}
                  </span>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{sc.description}</p>

                <div className="space-y-3 mb-6">
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase mb-1">Initial State</h4>
                    <div className="flex flex-wrap gap-1">
                      {sc.problem.initialState.map((init, i) => (
                        <span key={i} className="text-[11px] font-mono bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-gray-700 dark:text-gray-300">
                          {init}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase mb-1">Target Goal</h4>
                    <div className="flex flex-wrap gap-1">
                      {sc.problem.goalState.map((g, i) => (
                        <span key={i} className="text-[11px] font-mono bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded">
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Link
                to={`/workspace`}
                className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1 shadow-sm hover:shadow transition"
              >
                Open in Workspace <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
