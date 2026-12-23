import { createContext, ReactNode, useContext, useState } from 'react';

export interface ThemeColors {
  background: string;
  card: string;
  cardMuted: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  primary: string;
  primaryText: string;
  dangerBg: string;
  dangerBorder: string;
  dangerText: string;
  inputBg: string;
  tabBarBg: string;
  tabBarInactive: string;
}

const lightColors: ThemeColors = {
  background: '#F3F4F6',
  card: '#FFFFFF',
  cardMuted: '#F9FAFB',
  text: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#6B7280',
  border: '#E5E7EB',
  primary: '#2563EB',
  primaryText: '#FFFFFF',
  dangerBg: '#FEE2E2',
  dangerBorder: '#FECACA',
  dangerText: '#B91C1C',
  inputBg: '#FFFFFF',
  tabBarBg: '#FFFFFF',
  tabBarInactive: '#6B7280',
};

const darkColors: ThemeColors = {
  background: '#0F172A',
  card: '#1E293B',
  cardMuted: '#0F172A',
  text: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  border: '#334155',
  primary: '#3B82F6',
  primaryText: '#FFFFFF',
  dangerBg: '#450A0A',
  dangerBorder: '#7F1D1D',
  dangerText: '#FCA5A5',
  inputBg: '#0F172A',
  tabBarBg: '#1E293B',
  tabBarInactive: '#94A3B8',
};

interface ThemeContextValue {
  isDark: boolean;
  colors: ThemeColors;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        colors: isDark ? darkColors : lightColors,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe usarse dentro de un ThemeProvider');
  }
  return context;
};

export default ThemeProvider;