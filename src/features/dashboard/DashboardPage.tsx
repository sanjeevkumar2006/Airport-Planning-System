import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, DoorOpen, Clock, CheckCircle2, TrendingUp, DollarSign, Activity, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const stats = [
  { label: 'Total Operations', value: '156', icon: Activity, color: 'bg-indigo-500', note: 'Simulated' },
  { label: 'Active Aircraft', value: '12', icon: Plane, color: 'bg-cyan-500', note: 'Simulated' },
  { label: 'Available Gates', value: '8', icon: DoorOpen, color: 'bg-emerald-500', note: 'Simulated' },
  { label: 'Pending Ops', value: '5', icon: Clock, color: 'bg-orange-500', note: 'Simulated' },
  { label: 'Completed Plans', value: '143', icon: CheckCircle2, color: 'bg-green-500', note: 'Simulated' },
  { label: 'Efficiency', value: '91.7%', icon: TrendingUp, color: 'bg-purple-500', note: 'Simulated' },
  { label: 'Total Cost', value: '2,847', icon: DollarSign, color: 'bg-blue-500', note: 'Simulated' },
];

const activityData = [
  { day: 'Mon', operations: 22, completed: 20 },
  { day: 'Tue', operations: 28, completed: 26 },
  { day: 'Wed', operations: 18, completed: 17 },
  { day: 'Thu', operations: 32, completed: 30 },
  { day: 'Fri', operations: 25, completed: 24 },
  { day: 'Sat', operations: 15, completed: 14 },
  { day: 'Sun', operations: 16, completed: 12 },
];

const algorithmData = [
  { name: 'STRIPS', value: 45, color: '#4f46e5' },
  { name: 'Goal-Stack', value: 30, color: '#7c3aed' },
  { name: 'UCS', value: 25, color: '#06b6d4' },
];

const recentOps = [
  { scenario: 'Aircraft Departure', algorithm: 'STRIPS', status: 'success', cost: 33, time: 2.1 },
  { scenario: 'Gate Allocation', algorithm: 'UCS', status: 'success', cost: 12, time: 3.4 },
  { scenario: 'Ground Operations', algorithm: 'Goal-Stack', status: 'success', cost: 30, time: 1.8 },
  { scenario: 'Refueling & Boarding', algorithm: 'STRIPS', status: 'success', cost: 18, time: 0.9 },
  { scenario: 'Multi-Aircraft Ops', algorithm: 'UCS', status: 'failed', cost: 0, time: 5.2 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Overview of airport planning operations — <span className="text-orange-500">All data is simulated</span></p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-4 hover:shadow-lg transition">
            <div className="flex items-center gap-2 mb-2">
              <div className={`${s.color} rounded-lg p-1.5`}>
                <s.icon className="w-4 h-4 text-white" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">{s.value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className="text-[10px] text-orange-400 mt-1">{s.note}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Airport Activity (Last 7 Days) <span className="text-xs text-orange-400 ml-2">Simulated</span></h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip />
              <Bar dataKey="operations" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Operations" />
              <Bar dataKey="completed" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Completed" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Algorithm Usage <span className="text-xs text-orange-400 ml-2">Simulated</span></h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={algorithmData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${name} ${value}%`} labelLine={false}>
                {algorithmData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Operations */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
        <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Recent Planning Operations <span className="text-xs text-orange-400 ml-2">Simulated</span></h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 dark:text-gray-400 border-b dark:border-slate-700">
                <th className="pb-3 font-medium">Scenario</th>
                <th className="pb-3 font-medium">Algorithm</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Cost</th>
                <th className="pb-3 font-medium">Time (ms)</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-slate-700">
              {recentOps.map((op, i) => (
                <tr key={i} className="text-gray-700 dark:text-gray-300">
                  <td className="py-3 font-medium">{op.scenario}</td>
                  <td className="py-3">{op.algorithm}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      op.status === 'success' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {op.status}
                    </span>
                  </td>
                  <td className="py-3">{op.cost}</td>
                  <td className="py-3">{op.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Start */}
      <div>
        <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Quick Start Scenarios</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Aircraft Departure', id: 'departure', color: 'from-indigo-500 to-blue-600' },
            { name: 'Aircraft Arrival', id: 'arrival', color: 'from-emerald-500 to-teal-600' },
            { name: 'Refueling & Boarding', id: 'refuel-boarding', color: 'from-orange-500 to-amber-600' },
            { name: 'Ground Operations', id: 'ground-ops', color: 'from-purple-500 to-violet-600' },
          ].map((s) => (
            <Link
              key={s.id}
              to={`/workspace?scenario=${s.id}`}
              className={`bg-gradient-to-br ${s.color} rounded-xl p-5 text-white hover:shadow-lg transition-all hover:-translate-y-1`}
            >
              <Plane className="w-8 h-8 mb-3 opacity-80" />
              <h4 className="font-bold">{s.name}</h4>
              <p className="text-sm text-white/70 mt-1">Open in Workspace →</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
