import React, { useState } from 'react';
import { Plane, Fuel, Users, Wrench, CheckCircle2, AlertCircle, Circle } from 'lucide-react';
import { scenarios } from '../../data/scenarios';
import { AirportState, Aircraft, Gate } from '../../types';

export default function AirportSimulatorPage() {
  const [selectedScenario, setSelectedScenario] = useState(0);
  const [selectedAircraft, setSelectedAircraft] = useState<string | null>(null);
  const scenario = scenarios[selectedScenario];
  const airport = scenario.airportState;

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      available: 'text-emerald-500', occupied: 'text-blue-500', maintenance: 'text-orange-500',
      'in-use': 'text-blue-500', approaching: 'text-yellow-500', taxiway: 'text-indigo-500',
      'at-gate': 'text-blue-500', fueling: 'text-orange-500', boarding: 'text-purple-500',
      ready: 'text-emerald-500', 'taxiing-to-runway': 'text-cyan-500', 'at-runway': 'text-teal-500',
      departing: 'text-red-500', departed: 'text-gray-400',
    };
    return colors[status] || 'text-gray-500';
  };

  const getBadgeColor = (status: string) => {
    const colors: Record<string, string> = {
      available: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      occupied: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      maintenance: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
      'in-use': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Airport Environment Simulator</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Interactive visualization of airport operations — <span className="text-orange-500">Simulated environment</span></p>
        </div>
        <select
          value={selectedScenario}
          onChange={(e) => { setSelectedScenario(Number(e.target.value)); setSelectedAircraft(null); }}
          className="px-4 py-2 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-200 font-medium"
        >
          {scenarios.map((s, i) => (
            <option key={s.id} value={i}>{s.name}</option>
          ))}
        </select>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Airport Map */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <Plane className="w-5 h-5 text-indigo-500" /> Airport Map
          </h3>
          <svg viewBox="0 0 800 500" className="w-full h-auto bg-gradient-to-b from-sky-50 to-blue-50 dark:from-slate-700 dark:to-slate-800 rounded-xl border border-gray-200 dark:border-slate-600">
            {/* Background grass */}
            <rect x="0" y="0" width="800" height="500" fill="none" />

            {/* Taxiway */}
            <rect x="60" y="220" width="680" height="30" rx="4" fill="#94a3b8" opacity="0.3" />
            <text x="400" y="240" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="bold">TAXIWAY</text>

            {/* Terminal Building */}
            <rect x="150" y="80" width="220" height="120" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            <text x="260" y="130" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="bold">TERMINAL</text>
            <text x="260" y="150" textAnchor="middle" fill="#94a3b8" fontSize="10">Building</text>

            {/* Gates */}
            {airport.gates.map((gate, i) => {
              const gx = 180 + i * 70;
              const gy = 200;
              const isOccupied = gate.status === 'occupied';
              const fill = gate.status === 'available' ? '#10b981' : gate.status === 'occupied' ? '#3b82f6' : '#f97316';
              return (
                <g key={gate.id}>
                  <rect x={gx} y={gy} width="50" height="20" rx="4" fill={fill} opacity="0.8" />
                  <text x={gx + 25} y={gy + 14} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">{gate.name}</text>
                  {/* Jetbridge */}
                  <line x1={gx + 25} y1={gy} x2={gx + 25} y2={gy - 2} stroke={fill} strokeWidth="3" />
                </g>
              );
            })}

            {/* Runways */}
            {airport.runways.map((rw, i) => {
              const ry = 300 + i * 70;
              const fill = rw.status === 'available' ? '#475569' : rw.status === 'in-use' ? '#3b82f6' : '#f97316';
              return (
                <g key={rw.id}>
                  <rect x="450" y={ry} width="300" height="16" rx="2" fill={fill} />
                  <line x1="460" y1={ry + 8} x2="740" y2={ry + 8} stroke="white" strokeWidth="1" strokeDasharray="8 8" />
                  <text x="440" y={ry + 12} textAnchor="end" fill="#64748b" fontSize="11" fontWeight="bold">{rw.name}</text>
                </g>
              );
            })}

            {/* Fuel Station */}
            <rect x="400" y="130" width="40" height="40" rx="8" fill={airport.fuelStationAvailable ? '#f97316' : '#94a3b8'} opacity="0.8" />
            <text x="420" y="155" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">FUEL</text>

            {/* Maintenance */}
            <rect x="470" y="130" width="40" height="40" rx="8" fill="#eab308" opacity="0.6" />
            <text x="490" y="155" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold">MAINT</text>

            {/* Aircraft */}
            {airport.aircraft.map((ac) => {
              const isSelected = selectedAircraft === ac.id;
              return (
                <g
                  key={ac.id}
                  onClick={() => setSelectedAircraft(ac.id === selectedAircraft ? null : ac.id)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle cx={ac.x} cy={ac.y} r="22" fill="none" stroke="#06b6d4" strokeWidth="2" strokeDasharray="4 4">
                      <animateTransform attributeName="transform" type="rotate" from={`0 ${ac.x} ${ac.y}`} to={`360 ${ac.x} ${ac.y}`} dur="4s" repeatCount="indefinite" />
                    </circle>
                  )}
                  <polygon
                    points={`${ac.x - 10},${ac.y} ${ac.x + 12},${ac.y - 6} ${ac.x + 12},${ac.y + 6}`}
                    fill={ac.color}
                    stroke={isSelected ? '#06b6d4' : 'white'}
                    strokeWidth={isSelected ? 2 : 1}
                  />
                  <text x={ac.x} y={ac.y - 14} textAnchor="middle" fill={ac.color} fontSize="9" fontWeight="bold">{ac.flightNumber}</text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Side Panel */}
        <div className="space-y-4">
          {/* Gate Status */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-5">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3 text-sm">Gate Status</h3>
            <div className="space-y-2">
              {airport.gates.map((gate) => (
                <div key={gate.id} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-slate-700 rounded-lg">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{gate.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getBadgeColor(gate.status)}`}>
                    {gate.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Runway Status */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-5">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3 text-sm">Runway Status</h3>
            <div className="space-y-2">
              {airport.runways.map((rw) => (
                <div key={rw.id} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-slate-700 rounded-lg">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{rw.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getBadgeColor(rw.status)}`}>
                    {rw.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Aircraft List */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-5">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3 text-sm">Aircraft</h3>
            <div className="space-y-2">
              {airport.aircraft.map((ac) => (
                <button
                  key={ac.id}
                  onClick={() => setSelectedAircraft(ac.id === selectedAircraft ? null : ac.id)}
                  className={`w-full flex items-center gap-3 p-2 rounded-lg transition text-left ${
                    selectedAircraft === ac.id ? 'bg-cyan-50 dark:bg-cyan-900/20 ring-2 ring-cyan-500' : 'bg-gray-50 dark:bg-slate-700 hover:bg-gray-100 dark:hover:bg-slate-600'
                  }`}
                >
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: ac.color }} />
                  <div className="flex-1">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{ac.flightNumber}</span>
                    <span className={`text-xs ml-2 ${getStatusColor(ac.status)}`}>{ac.status}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Selected Aircraft Detail */}
          {selectedAircraft && (
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl shadow-md p-5 border border-cyan-200 dark:border-cyan-700">
              <h3 className="font-semibold text-gray-800 dark:text-white mb-3 text-sm">Selected Aircraft</h3>
              {(() => {
                const ac = airport.aircraft.find((a) => a.id === selectedAircraft);
                if (!ac) return null;
                return (
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium text-gray-600 dark:text-gray-400">Flight:</span> <span className="text-gray-800 dark:text-white font-bold">{ac.flightNumber}</span></p>
                    <p><span className="font-medium text-gray-600 dark:text-gray-400">Status:</span> <span className={getStatusColor(ac.status)}>{ac.status}</span></p>
                    {ac.gate && <p><span className="font-medium text-gray-600 dark:text-gray-400">Gate:</span> {ac.gate}</p>}
                    <p><span className="font-medium text-gray-600 dark:text-gray-400">Position:</span> ({ac.x}, {ac.y})</p>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Fuel Station */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-5">
            <div className="flex items-center gap-2">
              <Fuel className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Fuel Station</span>
              <span className={`ml-auto text-xs px-2 py-0.5 rounded-full font-medium ${airport.fuelStationAvailable ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-red-100 text-red-700'}`}>
                {airport.fuelStationAvailable ? 'Available' : 'In Use'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-xl p-4 flex items-center gap-3">
        <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
        <p className="text-sm text-blue-700 dark:text-blue-300">
          This is a simulated airport environment for educational demonstration. It does not represent real airport operations.
        </p>
      </div>
    </div>
  );
}
