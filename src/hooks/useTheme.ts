import { useState, useEffect, useCallback } from 'react';
import { ThemeMode } from '../types';
import { getTheme, setTheme as saveTheme } from '../services/storage';

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>(() => getTheme());

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return { theme, toggleTheme, setTheme: setThemeState };
}
