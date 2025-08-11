import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, TrendingUp, Target, Clock, AlertCircle, CheckCircle, X } from 'lucide-react';
import { useHabits } from '../context/HabitsContext.js';
import { generateNudges, getMotivationalQuote } from '../utils/nudges.js';

export default function NudgesPanel() {
  const { habits, settings, updateSettings } = useHabits();
  const [dismissedNudges, setDismissedNudges] = useState([]);

  if (habits.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="text-center py-12">
          <Lightbulb className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No nudges yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Start tracking habits to receive personalized suggestions
          </p>
        </div>
      </motion.div>
    );
  }

  // Generate nudges for all habits
  const allNudges = habits.flatMap(habit => {
    const nudges = generateNudges(habit);
    return nudges.map(nudge => ({
      ...nudge,
      habitId: habit.id,
      habitTitle: habit.title
    }));
  });

  // Filter out dismissed nudges and limit to top 5
  const activeNudges = allNudges
    .filter(nudge => !dismissedNudges.includes(`${nudge.habitId}-${nudge.type}`))
    .slice(0, 5);

  const dismissNudge = (habitId, type) => {
    setDismissedNudges(prev => [...prev, `${habitId}-${type}`]);
  };

  const getNudgeIcon = (type) => {
    switch (type) {
      case 'streak-maintenance':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'streak-goal':
        return <Target className="h-5 w-5 text-blue-500" />;
      case 'day-pattern':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'improvement':
        return <TrendingUp className="h-5 w-5 text-green-500" />;
      case 'decline':
        return <AlertCircle className="h-5 w-5 text-orange-500" />;
      case 'timing':
        return <Clock className="h-5 w-5 text-purple-500" />;
      case 'welcome':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <Lightbulb className="h-5 w-5 text-primary-500" />;
    }
  };

  const getNudgeColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20';
      case 'medium':
        return 'border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20';
      case 'low':
        return 'border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20';
      default:
        return 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Smart Nudges
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Personalized suggestions to help you build better habits
          </p>
        </div>
        
        {/* Toggle */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">Show nudges</span>
          <button
            onClick={() => updateSettings({ showNudges: !settings.showNudges })}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.showNudges ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.showNudges ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {!settings.showNudges ? (
        <div className="text-center py-12">
          <Lightbulb className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Nudges are disabled
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Enable nudges to receive personalized suggestions
          </p>
        </div>
      ) : (
        <>
          {/* Motivational Quote */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-6 mb-8 bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 border-primary-200 dark:border-primary-800"
          >
            <div className="flex items-start space-x-3">
              <Lightbulb className="h-6 w-6 text-primary-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  Today's Motivation
                </p>
                <p className="text-gray-700 dark:text-gray-300 italic">
                  "{getMotivationalQuote(habits[0])}"
                </p>
              </div>
            </div>
          </motion.div>

          {/* Nudges List */}
          <div className="space-y-4">
            <AnimatePresence>
              {activeNudges.map((nudge, index) => (
                <motion.div
                  key={`${nudge.habitId}-${nudge.type}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                  className={`card p-4 border-l-4 ${getNudgeColor(nudge.priority)}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      {getNudgeIcon(nudge.type)}
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 dark:text-white font-medium mb-1">
                          {nudge.habitTitle}
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          {nudge.message}
                        </p>
                        <div className="flex items-center space-x-2 mt-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            nudge.priority === 'high' 
                              ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                              : nudge.priority === 'medium'
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                              : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                          }`}>
                            {nudge.priority} priority
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => dismissNudge(nudge.habitId, nudge.type)}
                      className="p-1 rounded text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                      aria-label="Dismiss nudge"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {activeNudges.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-8"
              >
                <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  All caught up!
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  You're doing great with your habits. Keep up the good work!
                </p>
              </motion.div>
            )}
          </div>

          {/* Tips Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 card p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              💡 Pro Tips
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Complete habits early in the day to build momentum
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Focus on consistency rather than perfection
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Start with small, achievable habits
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Track your progress to stay motivated
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </motion.div>
  );
}
