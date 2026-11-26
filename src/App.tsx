import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import AppLayout from './components/layout/AppLayout';
import LandingPage from './features/landing/LandingPage';
import DashboardPage from './features/dashboard/DashboardPage';
import AirportSimulatorPage from './features/airport-simulator/AirportSimulatorPage';
import StripsPage from './features/strips/StripsPage';
import GoalStackPage from './features/goal-stack/GoalStackPage';
import UCSPage from './features/ucs/UCSPage';
import WorkspacePage from './features/planning-workspace/WorkspacePage';
import ComparisonPage from './features/comparison/ComparisonPage';
import ScenariosPage from './features/scenarios/ScenariosPage';
import LearningPage from './features/learning/LearningPage';
import QuizPage from './features/quiz/QuizPage';
import ReportsPage from './features/reports/ReportsPage';
import SettingsPage from './features/settings/SettingsPage';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page — no sidebar */}
        <Route path="/" element={<LandingPage />} />

        {/* App pages inside layout with sidebar */}
        <Route element={<AppLayout theme={theme} onToggleTheme={toggleTheme} />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/simulator" element={<AirportSimulatorPage />} />
          <Route path="/strips" element={<StripsPage />} />
          <Route path="/goal-stack" element={<GoalStackPage />} />
          <Route path="/ucs" element={<UCSPage />} />
          <Route path="/workspace" element={<WorkspacePage />} />
          <Route path="/comparison" element={<ComparisonPage />} />
          <Route path="/scenarios" element={<ScenariosPage />} />
          <Route path="/learning" element={<LearningPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage theme={theme} onToggleTheme={toggleTheme} />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
