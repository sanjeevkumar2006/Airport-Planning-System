// ============================================================
// Airport Planning System – Core Type Definitions
// ============================================================

// --- STRIPS Types ---

export interface Predicate {
  name: string;
  args: string[];
}

export function predicateToString(p: Predicate): string {
  return `${p.name}(${p.args.join(', ')})`;
}

export function parsePredicate(s: string): Predicate | null {
  const m = s.trim().match(/^(\w+)\(([^)]*)\)$/);
  if (!m) return null;
  const args = m[2]
    .split(',')
    .map((a) => a.trim())
    .filter(Boolean);
  return { name: m[1], args };
}

export type State = Set<string>;

export function stateToArray(s: State): string[] {
  return Array.from(s).sort();
}

export function stateFromArray(a: string[]): State {
  return new Set(a);
}

export interface StripsAction {
  name: string;
  parameters: string[];
  preconditions: Predicate[];
  addEffects: Predicate[];
  deleteEffects: Predicate[];
  cost: number;
}

export interface StripsProblem {
  name: string;
  predicates: string[];
  actions: StripsAction[];
  initialState: string[];
  goalState: string[];
}

export interface PlanStep {
  action: StripsAction;
  stateBefore: string[];
  stateAfter: string[];
  stepIndex: number;
}

export interface PlanResult {
  success: boolean;
  plan: PlanStep[];
  totalCost: number;
  exploredStates: number;
  executionTimeMs: number;
  error?: string;
}

// --- Goal-Stack Types ---

export type StackItem =
  | { kind: 'goal'; predicate: string }
  | { kind: 'conjunction'; predicates: string[] }
  | { kind: 'action'; action: StripsAction };

export interface GoalStackSnapshot {
  stack: StackItem[];
  currentState: string[];
  planSoFar: string[];
  description: string;
}

export interface GoalStackResult {
  success: boolean;
  plan: PlanStep[];
  totalCost: number;
  snapshots: GoalStackSnapshot[];
  executionTimeMs: number;
  error?: string;
}

// --- UCS Types ---

export interface UCSNode {
  state: string[];
  cost: number;
  path: PlanStep[];
  id: string;
}

export interface UCSSearchStep {
  stepNumber: number;
  currentNode: UCSNode;
  frontier: UCSNode[];
  explored: string[];
  description: string;
}

export interface UCSResult {
  success: boolean;
  plan: PlanStep[];
  totalCost: number;
  exploredStates: number;
  frontierMaxSize: number;
  searchSteps: UCSSearchStep[];
  executionTimeMs: number;
  error?: string;
}

// --- Airport Simulator Types ---

export type GateStatus = 'available' | 'occupied' | 'maintenance';
export type RunwayStatus = 'available' | 'in-use' | 'maintenance';
export type AircraftStatus =
  | 'approaching'
  | 'taxiway'
  | 'at-gate'
  | 'fueling'
  | 'boarding'
  | 'ready'
  | 'taxiing-to-runway'
  | 'at-runway'
  | 'departing'
  | 'departed';

export interface Gate {
  id: string;
  name: string;
  status: GateStatus;
  aircraft?: string;
  x: number;
  y: number;
}

export interface Runway {
  id: string;
  name: string;
  status: RunwayStatus;
  aircraft?: string;
}

export interface Aircraft {
  id: string;
  flightNumber: string;
  status: AircraftStatus;
  gate?: string;
  x: number;
  y: number;
  color: string;
}

export interface AirportState {
  gates: Gate[];
  runways: Runway[];
  aircraft: Aircraft[];
  fuelStationAvailable: boolean;
}

// --- Scenario Types ---

export interface Scenario {
  id: string;
  name: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  problem: StripsProblem;
  airportState: AirportState;
}

// --- Quiz Types ---

export interface QuizQuestion {
  id: string;
  topic: 'strips' | 'goal-stack' | 'ucs' | 'general';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizState {
  currentQuestion: number;
  answers: (number | null)[];
  score: number;
  completed: boolean;
}

// --- App-Level Types ---

export type AlgorithmType = 'strips' | 'goal-stack' | 'ucs';

export interface SimulationState {
  status: 'idle' | 'running' | 'paused' | 'completed' | 'error';
  currentStep: number;
  totalSteps: number;
  plan: PlanStep[];
  algorithm: AlgorithmType;
  speed: number;
}

export interface DashboardStats {
  totalOperations: number;
  activeAircraft: number;
  availableGates: number;
  pendingOperations: number;
  completedPlans: number;
  planningEfficiency: number;
  totalPlanningCost: number;
}

export interface PlanningHistoryEntry {
  id: string;
  timestamp: Date;
  scenarioName: string;
  algorithm: AlgorithmType;
  success: boolean;
  totalCost: number;
  stepsCount: number;
  executionTimeMs: number;
}

export type ThemeMode = 'light' | 'dark';
