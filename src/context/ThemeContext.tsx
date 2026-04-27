import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteSettings, HeroSlide } from '../types';
import { getSettings, getSlides } from '../services/store';

interface ThemeContextType {
  settings: SiteSettings;
  slides: HeroSlide[];
  isDark: boolean;
  toggleTheme: () => void;
  refreshSettings: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings>(getSettings());
  const [slides, setSlides] = useState<HeroSlide[]>(getSlides());
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('leko_theme');
    return saved ? saved === 'dark' : true;
  });

  const refreshSettings = () => {
    setSettings(getSettings());
    setSlides(getSlides());
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
    localStorage.setItem('leko_theme', !isDark ? 'dark' : 'light');
  };

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.style.setProperty('--color-bg', '#050505');
      root.style.setProperty('--color-text', '#f8fafc');
    } else {
      root.classList.remove('dark');
      root.style.setProperty('--color-bg', '#ffffff');
      root.style.setProperty('--color-text', '#0f172a');
    }

    // Dynamic Color Branding
    root.style.setProperty('--color-primary', settings.primaryColor);
    root.style.setProperty('--color-secondary', settings.secondaryColor);
  }, [isDark, settings]);

  return (
    <ThemeContext.Provider value={{ settings, slides, isDark, toggleTheme, refreshSettings }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
