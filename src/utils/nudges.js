/**
 * Utility functions for analyzing habit patterns and generating nudges
 */

import { getCurrentDate, getDateDaysAgo, getDayOfWeek } from './stats.js';

/**
 * Analyze habit patterns and generate personalized nudges
 * @param {Object} habit - Habit object with history
 * @returns {Array} Array of nudge suggestions
 */
export function generateNudges(habit) {
  if (!habit.history || Object.keys(habit.history).length === 0) {
    return [{
      type: 'welcome',
      message: `Welcome to tracking "${habit.title}"! Complete it today to start building your streak.`,
      priority: 'low'
    }];
  }

  const nudges = [];
  
  // Analyze day-of-week patterns
  const dayPatterns = analyzeDayPatterns(habit.history);
  if (dayPatterns) {
    nudges.push(dayPatterns);
  }
  
  // Analyze streak patterns
  const streakNudge = analyzeStreakPatterns(habit.history);
  if (streakNudge) {
    nudges.push(streakNudge);
  }
  
  // Analyze recent performance
  const recentNudge = analyzeRecentPerformance(habit.history);
  if (recentNudge) {
    nudges.push(recentNudge);
  }
  
  // Analyze completion timing
  const timingNudge = analyzeCompletionTiming(habit.history);
  if (timingNudge) {
    nudges.push(timingNudge);
  }
  
  // Sort by priority (high, medium, low)
  const priorityOrder = { high: 3, medium: 2, low: 1 };
  return nudges.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
}

/**
 * Analyze patterns based on day of the week
 * @param {Object} history - Habit completion history
 * @returns {Object|null} Nudge object or null
 */
function analyzeDayPatterns(history) {
  const dayStats = {
    Monday: { completed: 0, total: 0 },
    Tuesday: { completed: 0, total: 0 },
    Wednesday: { completed: 0, total: 0 },
    Thursday: { completed: 0, total: 0 },
    Friday: { completed: 0, total: 0 },
    Saturday: { completed: 0, total: 0 },
    Sunday: { completed: 0, total: 0 }
  };
  
  // Calculate completion rates for each day
  Object.entries(history).forEach(([date, completed]) => {
    const day = getDayOfWeek(date);
    dayStats[day].total++;
    if (completed) dayStats[day].completed++;
  });
  
  // Find the worst performing day
  let worstDay = null;
  let worstRate = 1;
  
  Object.entries(dayStats).forEach(([day, stats]) => {
    if (stats.total >= 3) { // Only consider days with enough data
      const rate = stats.completed / stats.total;
      if (rate < worstRate) {
        worstRate = rate;
        worstDay = day;
      }
    }
  });
  
  if (worstDay && worstRate < 0.5) {
    return {
      type: 'day-pattern',
      message: `You tend to skip "${habit.title}" on ${worstDay}s. Try doing it earlier in the day or setting a reminder.`,
      priority: 'medium'
    };
  }
  
  return null;
}

/**
 * Analyze streak patterns and provide motivation
 * @param {Object} history - Habit completion history
 * @returns {Object|null} Nudge object or null
 */
function analyzeStreakPatterns(history) {
  const dates = Object.keys(history).sort();
  let currentStreak = 0;
  let maxStreak = 0;
  let recentStreak = 0;
  
  // Calculate current and max streaks
  for (let i = dates.length - 1; i >= 0; i--) {
    if (history[dates[i]]) {
      currentStreak++;
      recentStreak++;
    } else {
      maxStreak = Math.max(maxStreak, recentStreak);
      recentStreak = 0;
    }
  }
  
  maxStreak = Math.max(maxStreak, recentStreak);
  
  // Check if streak is about to break
  const today = getCurrentDate();
  const yesterday = getDateDaysAgo(1);
  
  if (currentStreak > 0 && history[yesterday] && !history[today]) {
    return {
      type: 'streak-maintenance',
      message: `Don't break your ${currentStreak}-day streak! Complete "${habit.title}" today to keep it going.`,
      priority: 'high'
    };
  }
  
  // Encourage beating personal best
  if (currentStreak > 0 && currentStreak === maxStreak - 1) {
    return {
      type: 'streak-goal',
      message: `You're ${maxStreak - currentStreak} day away from your personal best streak! Keep going!`,
      priority: 'medium'
    };
  }
  
  return null;
}

/**
 * Analyze recent performance trends
 * @param {Object} history - Habit completion history
 * @returns {Object|null} Nudge object or null
 */
function analyzeRecentPerformance(history) {
  const last7Days = [];
  const last14Days = [];
  
  // Get data for last 7 and 14 days
  for (let i = 1; i <= 14; i++) {
    const date = getDateDaysAgo(i);
    if (history[date] !== undefined) {
      if (i <= 7) {
        last7Days.push(history[date]);
      }
      last14Days.push(history[date]);
    }
  }
  
  if (last7Days.length === 0 || last14Days.length === 0) return null;
  
  const recentRate = last7Days.filter(Boolean).length / last7Days.length;
  const previousRate = last14Days.slice(0, 7).filter(Boolean).length / Math.max(1, last14Days.slice(0, 7).length);
  
  // Detect improvement or decline
  if (recentRate > previousRate + 0.2) {
    return {
      type: 'improvement',
      message: `Great progress! You've been more consistent with "${habit.title}" lately. Keep up the momentum!`,
      priority: 'low'
    };
  } else if (recentRate < previousRate - 0.2) {
    return {
      type: 'decline',
      message: `Your consistency with "${habit.title}" has dropped recently. Try to get back on track today.`,
      priority: 'high'
    };
  }
  
  return null;
}

/**
 * Analyze completion timing patterns
 * @param {Object} history - Habit completion history
 * @returns {Object|null} Nudge object or null
 */
function analyzeCompletionTiming(history) {
  // This is a simplified version - in a real app, you'd track timestamps
  // For now, we'll use a placeholder that encourages morning completion
  const today = getCurrentDate();
  const yesterday = getDateDaysAgo(1);
  
  if (history[yesterday] && !history[today]) {
    return {
      type: 'timing',
      message: `Try completing "${habit.title}" earlier today - morning habits tend to stick better!`,
      priority: 'medium'
    };
  }
  
  return null;
}

/**
 * Get a motivational quote based on habit performance
 * @param {Object} habit - Habit object
 * @returns {string} Motivational message
 */
export function getMotivationalQuote(habit) {
  const quotes = [
    "Small steps, big changes.",
    "Consistency beats perfection.",
    "Every day is a fresh start.",
    "You're building the future you want.",
    "Progress, not perfection.",
    "Your habits shape your destiny.",
    "One day at a time.",
    "You've got this!",
    "Every completed habit is a win.",
    "Building better habits, one day at a time."
  ];
  
  return quotes[Math.floor(Math.random() * quotes.length)];
}

/**
 * Check if a habit needs immediate attention
 * @param {Object} habit - Habit object
 * @returns {boolean} Whether the habit needs attention
 */
export function needsAttention(habit) {
  if (!habit.history) return false;
  
  const today = getCurrentDate();
  const yesterday = getDateDaysAgo(1);
  
  // Check if habit was missed yesterday or today
  return habit.history[yesterday] === false || 
         (habit.history[today] === false);
}
