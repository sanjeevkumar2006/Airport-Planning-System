// ============================================================
// Local Storage Service
// ============================================================

import { PlanningHistoryEntry, ThemeMode, StripsProblem } from '../types';

const KEYS = {
  HISTORY: 'aps_planning_history',
  THEME: 'aps_theme',
  SAVED_PROBLEMS: 'aps_saved_problems',
  QUIZ_PROGRESS: 'aps_quiz_progress',
};

export function getHistory(): PlanningHistoryEntry[] {
  try {
    const raw = localStorage.getItem(KEYS.HISTORY);
    if (!raw) return [];
    return JSON.parse(raw).map((e: any) => ({ ...e, timestamp: new Date(e.timestamp) }));
  } catch {
    return [];
  }
}

export function addHistoryEntry(entry: PlanningHistoryEntry): void {
  const history = getHistory();
  history.unshift(entry);
  if (history.length > 100) history.length = 100;
  localStorage.setItem(KEYS.HISTORY, JSON.stringify(history));
}

export function clearHistory(): void {
  localStorage.removeItem(KEYS.HISTORY);
}

export function getTheme(): ThemeMode {
  return (localStorage.getItem(KEYS.THEME) as ThemeMode) || 'light';
}

export function setTheme(mode: ThemeMode): void {
  localStorage.setItem(KEYS.THEME, mode);
}

export function getSavedProblems(): StripsProblem[] {
  try {
    const raw = localStorage.getItem(KEYS.SAVED_PROBLEMS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveProblem(problem: StripsProblem): void {
  const problems = getSavedProblems();
  const idx = problems.findIndex((p) => p.name === problem.name);
  if (idx >= 0) problems[idx] = problem;
  else problems.push(problem);
  localStorage.setItem(KEYS.SAVED_PROBLEMS, JSON.stringify(problems));
}

export function getQuizProgress(): Record<string, number> {
  try {
    const raw = localStorage.getItem(KEYS.QUIZ_PROGRESS);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveQuizScore(topic: string, score: number): void {
  const progress = getQuizProgress();
  progress[topic] = Math.max(progress[topic] || 0, score);
  localStorage.setItem(KEYS.QUIZ_PROGRESS, JSON.stringify(progress));
}
