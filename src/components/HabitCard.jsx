import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Edit2, Trash2, Target, TrendingUp } from 'lucide-react';
import { useHabits } from '../context/HabitsContext.js';
import { calculateCurrentStreak, isCompletedToday, getCurrentDate } from '../utils/stats.js';
import { needsAttention } from '../utils/nudges.js';

export default function HabitCard({ habit, onEdit, onDelete }) {
  const { toggleHabit } = useHabits();
  const [isHovered, setIsHovered] = useState(false);
  
  const currentStreak = calculateCurrentStreak(habit.history);
  const completedToday = isCompletedToday(habit.history);
  const needsAttentionFlag = needsAttention(habit);
  
  const handleToggle = () => {
    const today = getCurrentDate();
    toggleHabit(habit.id, today, !completedToday);
  };

  const getIconComponent = (iconName) => {
    const iconMap = {
      'target': Target,
      'trending-up': TrendingUp,
      'check': Check,
      'x': X
    };
    return iconMap[iconName] || Target;
  };

  const IconComponent = getIconComponent(habit.icon);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -2 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`card p-6 transition-all duration-200 ${
        needsAttentionFlag ? 'ring-2 ring-red-200 dark:ring-red-800' : ''
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div 
            className="p-2 rounded-lg"
            style={{ backgroundColor: `${habit.color}20`, color: habit.color }}
          >
            <IconComponent className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {habit.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {currentStreak} day{currentStreak !== 1 ? 's' : ''} streak
            </p>
          </div>
        </div>
        
        {/* Action Buttons */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex space-x-1"
            >
              <button
                onClick={() => onEdit(habit)}
                className="p-1 rounded text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                aria-label="Edit habit"
              >
                <Edit2 className="h-4 w-4" />
              </button>
              <button
                onClick={() => onDelete(habit.id)}
                className="p-1 rounded text-gray-400 hover:text-red-500 transition-colors"
                aria-label="Delete habit"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleToggle}
        className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
          completedToday
            ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 border border-green-200 dark:border-green-800'
            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600'
        }`}
      >
        <div className="flex items-center justify-center space-x-2">
          {completedToday ? (
            <>
              <Check className="h-5 w-5" />
              <span>Completed Today</span>
            </>
          ) : (
            <>
              <Target className="h-5 w-5" />
              <span>Mark Complete</span>
            </>
          )}
        </div>
      </motion.button>

      {/* Attention Indicator */}
      {needsAttentionFlag && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-3 p-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
        >
          <p className="text-xs text-red-600 dark:text-red-400">
            ⚠️ Needs attention - missed recently
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
