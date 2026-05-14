import React, { useEffect, useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

const THEME_KEY = 'cc_theme';

const ThemeToggle = () => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem(THEME_KEY, next);
  };

  return (
    <button
      onClick={toggle}
      className="inline-flex items-center justify-center p-2 rounded-xl hover:bg-white/60 dark:hover:bg-white/10 transition-colors"
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      {theme === 'dark' ? <FiSun className="text-yellow-300" /> : <FiMoon className="text-gray-600" />}
    </button>
  );
};

export default ThemeToggle;

