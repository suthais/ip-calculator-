import React, { useEffect } from 'react';
import { Moon, Sun, Network } from 'lucide-react';
import { useThemeStore } from '../store/useThemeStore';
import { motion } from 'framer-motion';

export const Navbar: React.FC<{
  onViewChange?: (view: 'calculator' | 'history') => void;
  currentView?: 'calculator' | 'history';
}> = ({ onViewChange, currentView = 'calculator' }) => {
  const { isDarkMode, toggleTheme, setTheme } = useThemeStore();

  useEffect(() => {
    // Initial theme setup
    setTheme(true); // Default to dark mode as requested
  }, [setTheme]);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className="sticky top-0 z-50 w-full glass-panel border-b border-gray-200/50 dark:border-gray-800/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-premium rounded-lg text-white">
              <Network size={24} />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
              IPCalc <span className="text-gradient">Pro</span>
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            {onViewChange && (
              <button
                onClick={() => onViewChange(currentView === 'calculator' ? 'history' : 'calculator')}
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-full shadow-sm text-sm font-medium text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
              >
                {currentView === 'calculator' ? 'View History' : 'Back to Calculator'}
              </button>
            )}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Toggle Dark Mode"
            >
              <motion.div
                initial={false}
                animate={{ rotate: isDarkMode ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </motion.div>
            </button>
            <button className="hidden sm:inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-gradient-premium hover:opacity-90 transition-opacity">
              Export PDF
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};
