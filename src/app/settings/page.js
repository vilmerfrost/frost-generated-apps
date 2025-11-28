"use client";

import { useState, useEffect } from 'react';
import { Switch } from '@radix-ui/react-switch';

export default function SettingsPage() {
  const [theme, setTheme] = useState('system');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const storedTheme = localStorage.getItem('theme') || 'system';
    setTheme(storedTheme);

    if (theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme, mounted]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);

    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1>Settings</h1>
      <div className="flex items-center space-x-2">
        <label htmlFor="dark-mode">Dark Mode</label>
        <Switch
          id="dark-mode"
          checked={theme === 'dark'}
          onCheckedChange={toggleTheme}
        />
      </div>
    </div>
  );
}