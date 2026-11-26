import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Cpu, Layers, Search, ArrowRight, Zap, Shield, BarChart3, ChevronRight, Map, BookOpen, Target } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ════════ HERO ════════ */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-[#1e3a5f] via-[#4f46e5] to-[#7c3aed] text-white overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl" />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6 animate-fade-in-up">
          <div className="flex justify-center mb-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 animate-plane-move">
              <Plane className="w-16 h-16 text-cyan-300" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Intelligent Planning for
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">
              Smarter Airports
            </span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
            Harness AI-powered planning algorithms — STRIPS, Goal-Stack Planning, and Uniform Cost Search — to optimize every airport operation from gate allocation to departure sequencing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/30 transition-all hover:shadow-xl hover:scale-105"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/learning"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 hover:bg-white/10 text-white font-semibold rounded-xl transition-all hover:border-white/60"
            >
              Explore Algorithms <BookOpen className="w-5 h-5" />
            </Link>
          </div>

          <p className="mt-8 text-sm text-blue-200/60">Educational AI Planning Simulator · Simulated Data Only</p>
        </div>
      </section>

      {/* ════════ FEATURES ════════ */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Three Powerful AI Algorithms</h2>
          <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
            Each algorithm approaches airport planning differently. Learn how they work and compare their results.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Cpu, title: 'STRIPS', desc: 'Define actions with preconditions and effects to plan sequences of operations.', color: 'from-indigo-500 to-indigo-600', bg: 'bg-indigo-50' },
              { icon: Layers, title: 'Goal-Stack Planning', desc: 'Decompose complex goals into achievable subgoals using backward chaining.', color: 'from-purple-500 to-purple-600', bg: 'bg-purple-50' },
              { icon: Search, title: 'Uniform Cost Search', desc: 'Find optimal lowest-cost plans using a priority queue and cumulative costs.', color: 'from-cyan-500 to-cyan-600', bg: 'bg-cyan-50' },
            ].map((f) => (
              <div key={f.title} className={`${f.bg} rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1`}>
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${f.color} text-white mb-4`}>
                  <f.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ HOW IT WORKS ════════ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">How It Works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Define the Problem', desc: 'Set the initial state, goals, and available actions.', icon: Target },
              { step: '02', title: 'Choose Algorithm', desc: 'Select STRIPS, Goal-Stack, or UCS.', icon: Zap },
              { step: '03', title: 'Execute Planning', desc: 'Watch the algorithm solve step by step.', icon: Map },
              { step: '04', title: 'Analyze Results', desc: 'Compare performance and export reports.', icon: BarChart3 },
            ].map((s) => (
              <div key={s.step} className="text-center group">
                <div className="relative inline-flex mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <s.icon className="w-7 h-7" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 bg-cyan-500 text-white text-xs font-bold rounded-full flex items-center justify-center">{s.step}</span>
                </div>
                <h4 className="font-bold text-gray-800 mb-2">{s.title}</h4>
                <p className="text-sm text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ USE CASES ════════ */}
      <section className="py-20 px-6 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Airport Planning Use Cases</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'Aircraft Departure Sequencing', desc: 'Plan the optimal sequence: gate → refuel → board → taxi → depart.' },
              { title: 'Gate Allocation', desc: 'Assign arriving aircraft to available gates while respecting constraints.' },
              { title: 'Ground Operations', desc: 'Coordinate refueling, baggage, maintenance across multiple aircraft.' },
              { title: 'Runway Scheduling', desc: 'Manage runway usage to minimize delays and conflicts.' },
            ].map((u) => (
              <div key={u.title} className="flex gap-4 p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                    <ChevronRight className="w-5 h-5 text-indigo-600" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">{u.title}</h4>
                  <p className="text-sm text-gray-500">{u.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ FOOTER ════════ */}
      <footer className="bg-gradient-to-br from-[#1e3a5f] to-[#4f46e5] text-white py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <Plane className="w-8 h-8 text-cyan-300" />
          </div>
          <h3 className="text-xl font-bold mb-2">Airport Planning System</h3>
          <p className="text-blue-200 text-sm mb-1">Plan Smarter. Fly Safer. Optimize Every Move.</p>
          <p className="text-blue-300/50 text-xs mt-4">Educational AI Planning Simulator — Simulated data only</p>
          <p className="text-blue-300/40 text-xs mt-2">© 2024 Airport Planning System. Built for educational demonstration.</p>
        </div>
      </footer>
    </div>
  );
}
