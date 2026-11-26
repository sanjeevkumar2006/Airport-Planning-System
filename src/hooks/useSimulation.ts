import { useState, useCallback, useRef, useEffect } from 'react';
import { SimulationState, PlanStep, AlgorithmType } from '../types';

export function useSimulation() {
  const [simState, setSimState] = useState<SimulationState>({
    status: 'idle',
    currentStep: 0,
    totalSteps: 0,
    plan: [],
    algorithm: 'strips',
    speed: 1000,
  });

  const timerRef = useRef<number | null>(null);

  const loadPlan = useCallback((plan: PlanStep[], algorithm: AlgorithmType) => {
    stopTimer();
    setSimState({
      status: 'idle',
      currentStep: 0,
      totalSteps: plan.length,
      plan,
      algorithm,
      speed: 1000,
    });
  }, []);

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const play = useCallback(() => {
    setSimState((prev) => {
      if (prev.status === 'completed') return prev;
      return { ...prev, status: 'running' };
    });
  }, []);

  const pause = useCallback(() => {
    stopTimer();
    setSimState((prev) => ({ ...prev, status: 'paused' }));
  }, []);

  const reset = useCallback(() => {
    stopTimer();
    setSimState((prev) => ({ ...prev, status: 'idle', currentStep: 0 }));
  }, []);

  const stepForward = useCallback(() => {
    setSimState((prev) => {
      if (prev.currentStep >= prev.totalSteps) return { ...prev, status: 'completed' };
      const next = prev.currentStep + 1;
      return {
        ...prev,
        currentStep: next,
        status: next >= prev.totalSteps ? 'completed' : prev.status,
      };
    });
  }, []);

  const executeAll = useCallback(() => {
    setSimState((prev) => ({
      ...prev,
      currentStep: prev.totalSteps,
      status: 'completed',
    }));
  }, []);

  const setSpeed = useCallback((speed: number) => {
    setSimState((prev) => ({ ...prev, speed }));
  }, []);

  // Auto-advance when running
  useEffect(() => {
    if (simState.status === 'running') {
      timerRef.current = window.setInterval(() => {
        stepForward();
      }, simState.speed);
    } else {
      stopTimer();
    }
    return stopTimer;
  }, [simState.status, simState.speed, stepForward]);

  return {
    simState,
    loadPlan,
    play,
    pause,
    reset,
    stepForward,
    executeAll,
    setSpeed,
  };
}
