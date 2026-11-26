// ============================================================
// Prebuilt Airport Scenarios
// ============================================================

import { Scenario, StripsProblem, AirportState } from '../types';

// Helper to create predicates
const p = (name: string, ...args: string[]) => ({ name, args });

// ---- Scenario 1: Aircraft Departure ----
const departureProblem: StripsProblem = {
  name: 'Aircraft Departure',
  predicates: [
    'AircraftAtTaxiway', 'GateAvailable', 'FuelStationAvailable',
    'RunwayAvailable', 'AircraftAtGate', 'AircraftFueled',
    'BoardingComplete', 'AircraftReady', 'AircraftAtRunway',
    'AircraftDeparted',
  ],
  initialState: [
    'AircraftAtTaxiway(Flight101)',
    'GateAvailable(GateA)',
    'FuelStationAvailable(Station1)',
    'RunwayAvailable(Runway1)',
  ],
  goalState: ['AircraftDeparted(Flight101)'],
  actions: [
    {
      name: 'MoveToGate',
      parameters: ['Flight101', 'GateA'],
      preconditions: [p('AircraftAtTaxiway', 'Flight101'), p('GateAvailable', 'GateA')],
      addEffects: [p('AircraftAtGate', 'Flight101', 'GateA')],
      deleteEffects: [p('AircraftAtTaxiway', 'Flight101'), p('GateAvailable', 'GateA')],
      cost: 5,
    },
    {
      name: 'RefuelAircraft',
      parameters: ['Flight101', 'Station1'],
      preconditions: [p('AircraftAtGate', 'Flight101', 'GateA'), p('FuelStationAvailable', 'Station1')],
      addEffects: [p('AircraftFueled', 'Flight101')],
      deleteEffects: [p('FuelStationAvailable', 'Station1')],
      cost: 10,
    },
    {
      name: 'CompleteBoarding',
      parameters: ['Flight101'],
      preconditions: [p('AircraftAtGate', 'Flight101', 'GateA'), p('AircraftFueled', 'Flight101')],
      addEffects: [p('BoardingComplete', 'Flight101'), p('AircraftReady', 'Flight101')],
      deleteEffects: [],
      cost: 8,
    },
    {
      name: 'TaxiToRunway',
      parameters: ['Flight101', 'Runway1'],
      preconditions: [p('AircraftReady', 'Flight101'), p('RunwayAvailable', 'Runway1')],
      addEffects: [p('AircraftAtRunway', 'Flight101', 'Runway1')],
      deleteEffects: [p('AircraftAtGate', 'Flight101', 'GateA')],
      cost: 6,
    },
    {
      name: 'DepartAircraft',
      parameters: ['Flight101', 'Runway1'],
      preconditions: [p('AircraftAtRunway', 'Flight101', 'Runway1'), p('RunwayAvailable', 'Runway1')],
      addEffects: [p('AircraftDeparted', 'Flight101')],
      deleteEffects: [p('AircraftAtRunway', 'Flight101', 'Runway1'), p('RunwayAvailable', 'Runway1')],
      cost: 4,
    },
  ],
};

const departureAirport: AirportState = {
  gates: [
    { id: 'gateA', name: 'Gate A', status: 'available', x: 200, y: 150 },
    { id: 'gateB', name: 'Gate B', status: 'available', x: 200, y: 250 },
    { id: 'gateC', name: 'Gate C', status: 'occupied', aircraft: 'Flight202', x: 200, y: 350 },
  ],
  runways: [
    { id: 'runway1', name: 'Runway 1', status: 'available' },
    { id: 'runway2', name: 'Runway 2', status: 'maintenance' },
  ],
  aircraft: [
    { id: 'flight101', flightNumber: 'Flight101', status: 'taxiway', x: 100, y: 400, color: '#3B82F6' },
    { id: 'flight202', flightNumber: 'Flight202', status: 'at-gate', gate: 'gateC', x: 220, y: 350, color: '#8B5CF6' },
  ],
  fuelStationAvailable: true,
};

// ---- Scenario 2: Aircraft Arrival and Gate Allocation ----
const arrivalProblem: StripsProblem = {
  name: 'Aircraft Arrival & Gate Allocation',
  predicates: [
    'AircraftApproaching', 'RunwayAvailable', 'GateAvailable',
    'AircraftLanded', 'AircraftAtTaxiway', 'AircraftAtGate',
  ],
  initialState: [
    'AircraftApproaching(Flight303)',
    'RunwayAvailable(Runway1)',
    'GateAvailable(GateB)',
  ],
  goalState: ['AircraftAtGate(Flight303, GateB)'],
  actions: [
    {
      name: 'LandAircraft',
      parameters: ['Flight303', 'Runway1'],
      preconditions: [p('AircraftApproaching', 'Flight303'), p('RunwayAvailable', 'Runway1')],
      addEffects: [p('AircraftLanded', 'Flight303'), p('AircraftAtTaxiway', 'Flight303')],
      deleteEffects: [p('AircraftApproaching', 'Flight303'), p('RunwayAvailable', 'Runway1')],
      cost: 7,
    },
    {
      name: 'TaxiToGate',
      parameters: ['Flight303', 'GateB'],
      preconditions: [p('AircraftAtTaxiway', 'Flight303'), p('GateAvailable', 'GateB')],
      addEffects: [p('AircraftAtGate', 'Flight303', 'GateB')],
      deleteEffects: [p('AircraftAtTaxiway', 'Flight303'), p('GateAvailable', 'GateB')],
      cost: 5,
    },
  ],
};

const arrivalAirport: AirportState = {
  gates: [
    { id: 'gateA', name: 'Gate A', status: 'occupied', aircraft: 'Flight100', x: 200, y: 150 },
    { id: 'gateB', name: 'Gate B', status: 'available', x: 200, y: 250 },
  ],
  runways: [
    { id: 'runway1', name: 'Runway 1', status: 'available' },
  ],
  aircraft: [
    { id: 'flight100', flightNumber: 'Flight100', status: 'at-gate', gate: 'gateA', x: 220, y: 150, color: '#10B981' },
    { id: 'flight303', flightNumber: 'Flight303', status: 'approaching', x: 500, y: 50, color: '#F59E0B' },
  ],
  fuelStationAvailable: true,
};

// ---- Scenario 3: Refueling and Boarding ----
const refuelBoardingProblem: StripsProblem = {
  name: 'Aircraft Refueling & Boarding',
  predicates: [
    'AircraftAtGate', 'FuelStationAvailable', 'AircraftFueled',
    'BoardingComplete', 'AircraftReady',
  ],
  initialState: [
    'AircraftAtGate(Flight404, GateA)',
    'FuelStationAvailable(Station1)',
  ],
  goalState: ['AircraftReady(Flight404)'],
  actions: [
    {
      name: 'RefuelAircraft',
      parameters: ['Flight404', 'Station1'],
      preconditions: [p('AircraftAtGate', 'Flight404', 'GateA'), p('FuelStationAvailable', 'Station1')],
      addEffects: [p('AircraftFueled', 'Flight404')],
      deleteEffects: [p('FuelStationAvailable', 'Station1')],
      cost: 10,
    },
    {
      name: 'CompleteBoarding',
      parameters: ['Flight404'],
      preconditions: [p('AircraftAtGate', 'Flight404', 'GateA'), p('AircraftFueled', 'Flight404')],
      addEffects: [p('BoardingComplete', 'Flight404'), p('AircraftReady', 'Flight404')],
      deleteEffects: [],
      cost: 8,
    },
  ],
};

const refuelAirport: AirportState = {
  gates: [
    { id: 'gateA', name: 'Gate A', status: 'occupied', aircraft: 'Flight404', x: 200, y: 150 },
    { id: 'gateB', name: 'Gate B', status: 'available', x: 200, y: 250 },
  ],
  runways: [
    { id: 'runway1', name: 'Runway 1', status: 'available' },
  ],
  aircraft: [
    { id: 'flight404', flightNumber: 'Flight404', status: 'at-gate', gate: 'gateA', x: 220, y: 150, color: '#EF4444' },
  ],
  fuelStationAvailable: true,
};

// ---- Scenario 4: Ground Operations ----
const groundOpsProblem: StripsProblem = {
  name: 'Airport Ground Operations',
  predicates: [
    'AircraftAtTaxiway', 'GateAvailable', 'FuelStationAvailable',
    'AircraftAtGate', 'AircraftFueled', 'BaggageLoaded',
    'AircraftServiced',
  ],
  initialState: [
    'AircraftAtTaxiway(Flight501)',
    'AircraftAtTaxiway(Flight502)',
    'GateAvailable(GateA)',
    'GateAvailable(GateC)',
    'FuelStationAvailable(Station1)',
  ],
  goalState: [
    'AircraftServiced(Flight501)',
    'AircraftAtGate(Flight502, GateC)',
  ],
  actions: [
    {
      name: 'MoveToGateA',
      parameters: ['Flight501', 'GateA'],
      preconditions: [p('AircraftAtTaxiway', 'Flight501'), p('GateAvailable', 'GateA')],
      addEffects: [p('AircraftAtGate', 'Flight501', 'GateA')],
      deleteEffects: [p('AircraftAtTaxiway', 'Flight501'), p('GateAvailable', 'GateA')],
      cost: 5,
    },
    {
      name: 'MoveToGateC',
      parameters: ['Flight502', 'GateC'],
      preconditions: [p('AircraftAtTaxiway', 'Flight502'), p('GateAvailable', 'GateC')],
      addEffects: [p('AircraftAtGate', 'Flight502', 'GateC')],
      deleteEffects: [p('AircraftAtTaxiway', 'Flight502'), p('GateAvailable', 'GateC')],
      cost: 5,
    },
    {
      name: 'RefuelFlight501',
      parameters: ['Flight501', 'Station1'],
      preconditions: [p('AircraftAtGate', 'Flight501', 'GateA'), p('FuelStationAvailable', 'Station1')],
      addEffects: [p('AircraftFueled', 'Flight501')],
      deleteEffects: [p('FuelStationAvailable', 'Station1')],
      cost: 10,
    },
    {
      name: 'LoadBaggage',
      parameters: ['Flight501'],
      preconditions: [p('AircraftAtGate', 'Flight501', 'GateA')],
      addEffects: [p('BaggageLoaded', 'Flight501')],
      deleteEffects: [],
      cost: 7,
    },
    {
      name: 'ServiceAircraft',
      parameters: ['Flight501'],
      preconditions: [p('AircraftFueled', 'Flight501'), p('BaggageLoaded', 'Flight501')],
      addEffects: [p('AircraftServiced', 'Flight501')],
      deleteEffects: [],
      cost: 3,
    },
  ],
};

const groundOpsAirport: AirportState = {
  gates: [
    { id: 'gateA', name: 'Gate A', status: 'available', x: 200, y: 150 },
    { id: 'gateB', name: 'Gate B', status: 'occupied', aircraft: 'Flight200', x: 200, y: 250 },
    { id: 'gateC', name: 'Gate C', status: 'available', x: 200, y: 350 },
  ],
  runways: [
    { id: 'runway1', name: 'Runway 1', status: 'available' },
    { id: 'runway2', name: 'Runway 2', status: 'available' },
  ],
  aircraft: [
    { id: 'flight501', flightNumber: 'Flight501', status: 'taxiway', x: 100, y: 200, color: '#3B82F6' },
    { id: 'flight502', flightNumber: 'Flight502', status: 'taxiway', x: 100, y: 400, color: '#10B981' },
    { id: 'flight200', flightNumber: 'Flight200', status: 'at-gate', gate: 'gateB', x: 220, y: 250, color: '#8B5CF6' },
  ],
  fuelStationAvailable: true,
};

// ---- Export all scenarios ----

export const scenarios: Scenario[] = [
  {
    id: 'departure',
    name: 'Aircraft Departure',
    description: 'Complete the full departure sequence: move to gate, refuel, board passengers, taxi to runway, and depart.',
    category: 'Departure',
    difficulty: 'beginner',
    problem: departureProblem,
    airportState: departureAirport,
  },
  {
    id: 'arrival',
    name: 'Aircraft Arrival & Gate Allocation',
    description: 'Land an approaching aircraft and taxi it to an available gate.',
    category: 'Arrival',
    difficulty: 'beginner',
    problem: arrivalProblem,
    airportState: arrivalAirport,
  },
  {
    id: 'refuel-boarding',
    name: 'Aircraft Refueling & Boarding',
    description: 'Refuel an aircraft at its gate and complete passenger boarding to make it departure-ready.',
    category: 'Ground Ops',
    difficulty: 'intermediate',
    problem: refuelBoardingProblem,
    airportState: refuelAirport,
  },
  {
    id: 'ground-ops',
    name: 'Airport Ground Operations',
    description: 'Manage multiple aircraft with gate assignments, refueling, baggage loading, and servicing.',
    category: 'Ground Ops',
    difficulty: 'advanced',
    problem: groundOpsProblem,
    airportState: groundOpsAirport,
  },
];

export function getScenarioById(id: string): Scenario | undefined {
  return scenarios.find((s) => s.id === id);
}
