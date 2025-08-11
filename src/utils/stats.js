/**
 * Utility functions for calculating habit statistics
 */

/**
 * Get the current date in YYYY-MM-DD format
 * @returns {string} Current date string
 */
export function getCurrentDate() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Get the date for a specific number of days ago
 * @param {number} daysAgo - Number of days to go back
 * @returns {string} Date string in YYYY-MM-DD format
 */
export function getDateDaysAgo(daysAgo) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
}

/**
 * Calculate the current streak for a habit
 * @param {Object} history - Habit completion history { [date]: boolean }
 * @returns {number} Current streak count
 */
export function calculateCurrentStreak(history) {
  if (!history || Object.keys(history).length === 0) return 0;
  
  const dates = Object.keys(history).sort().reverse();
  let streak = 0;
  let currentDate = new Date();
  
  for (let i = 0; i < 365; i++) { // Check up to a year back
    const dateStr = currentDate.toISOString().split('T')[0];
    
    if (history[dateStr] === true) {
      streak++;
    } else if (history[dateStr] === false) {
      break; // Streak broken
    } else {
      // No entry for this date, check if it's today or future
      if (i === 0) {
        // Today has no entry, check yesterday
        currentDate.setDate(currentDate.getDate() - 1);
        continue;
      } else {
        break; // No entry for past date, streak ends
      }
    }
    
    currentDate.setDate(currentDate.getDate() - 1);
  }
  
  return streak;
}

/**
 * Calculate the longest streak for a habit
 * @param {Object} history - Habit completion history { [date]: boolean }
 * @returns {number} Longest streak count
 */
export function calculateLongestStreak(history) {
  if (!history || Object.keys(history).length === 0) return 0;
  
  const dates = Object.keys(history).sort();
  let longestStreak = 0;
  let currentStreak = 0;
  
  for (const date of dates) {
    if (history[date] === true) {
      currentStreak++;
      longestStreak = Math.max(longestStreak, currentStreak);
    } else {
      currentStreak = 0;
    }
  }
  
  return longestStreak;
}

/**
 * Calculate completion percentage for a given time period
 * @param {Object} history - Habit completion history { [date]: boolean }
 * @param {number} days - Number of days to look back
 * @returns {number} Completion percentage (0-100)
 */
export function calculateCompletionPercentage(history, days = 7) {
  if (!history || Object.keys(history).length === 0) return 0;
  
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  let completed = 0;
  let total = 0;
  
  for (let i = 0; i < days; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    
    if (history[dateStr] !== undefined) {
      total++;
      if (history[dateStr] === true) {
        completed++;
      }
    }
  }
  
  return total > 0 ? Math.round((completed / total) * 100) : 0;
}

/**
 * Get weekly completion data for charts
 * @param {Object} history - Habit completion history { [date]: boolean }
 * @returns {Array} Array of completion data for the last 7 days
 */
export function getWeeklyData(history) {
  const weekData = [];
  
  for (let i = 6; i >= 0; i--) {
    const date = getDateDaysAgo(i);
    const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'short' });
    const completed = history[date] === true ? 1 : 0;
    
    weekData.push({
      day: dayName,
      completed,
      date
    });
  }
  
  return weekData;
}

/**
 * Get monthly completion data for charts
 * @param {Object} history - Habit completion history { [date]: boolean }
 * @returns {Array} Array of completion data for the last 30 days
 */
export function getMonthlyData(history) {
  const monthData = [];
  
  for (let i = 29; i >= 0; i--) {
    const date = getDateDaysAgo(i);
    const dayOfMonth = new Date(date).getDate();
    const completed = history[date] === true ? 1 : 0;
    
    monthData.push({
      day: dayOfMonth,
      completed,
      date
    });
  }
  
  return monthData;
}

/**
 * Check if a habit was completed today
 * @param {Object} history - Habit completion history { [date]: boolean }
 * @returns {boolean} Whether the habit was completed today
 */
export function isCompletedToday(history) {
  const today = getCurrentDate();
  return history[today] === true;
}

/**
 * Get the day of week name
 * @param {string} dateStr - Date string in YYYY-MM-DD format
 * @returns {string} Day name (Monday, Tuesday, etc.)
 */
export function getDayOfWeek(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { weekday: 'long' });
}
