import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Target, TrendingUp } from 'lucide-react';
import { useHabits } from '../context/HabitsContext.js';
import { calculateCurrentStreak, calculateCompletionPercentage } from '../utils/stats.js';

export default function Header() {
  const { habits, settings, updateSettings } = useHabits();

  // Calculate overall stats
  const totalHabits = habits.length;
  const completedToday = habits.filter(habit => {
    const today = new Date().toISOString().split('T')[0];
    return habit.history[today] === true;
  }).length;

  const overallStreak = habits.length > 0 ? Math.min(
    ...habits.map(habit => calculateCurrentStreak(habit.history))
  ) : 0;

  const overallCompletion = habits.length > 0 ? Math.round(
    habits.reduce((acc, habit) => {
      return acc + calculateCompletionPercentage(habit.history, 7);
    }, 0) / habits.length
  ) : 0;

  const toggleTheme = () => {
    const newTheme = settings.theme === 'light' ? 'dark' : 'light';
    updateSettings({ theme: newTheme });
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  // Set initial theme
  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.theme === 'dark');
  }, [settings.theme]);

  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* App Title and Stats */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Target className="h-8 w-8 text-primary-600" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Micro Habit Tracker
              </h1>
            </div>
            
            {/* Quick Stats */}
            {totalHabits > 0 && (
              <div className="hidden md:flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                  <TrendingUp className="h-4 w-4" />
                  <span>{completedToday}/{totalHabits} today</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                  <Target className="h-4 w-4" />
                  <span>{overallStreak} day streak</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                  <span>{overallCompletion}% this week</span>
                </div>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
            aria-label="Toggle theme"
          >
            {settings.theme === 'light' ? (
              <Moon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
            ) : (
              <Sun className="h-5 w-5 text-gray-600 dark:text-gray-300" />
            )}
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
