import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Target, Calendar, BarChart3 } from 'lucide-react';
import { useHabits } from '../context/HabitsContext.js';
import { 
  calculateCurrentStreak, 
  calculateLongestStreak, 
  calculateCompletionPercentage,
  getWeeklyData,
  getMonthlyData
} from '../utils/stats.js';

export default function StatsDashboard() {
  const { habits } = useHabits();
  const [selectedHabit, setSelectedHabit] = useState(null);
  const [timeRange, setTimeRange] = useState('week'); // 'week' or 'month'

  if (habits.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="text-center py-12">
          <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No data to display
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Add some habits and start tracking to see your statistics
          </p>
        </div>
      </motion.div>
    );
  }

  // Calculate overall stats
  const overallStats = {
    totalHabits: habits.length,
    averageStreak: Math.round(
      habits.reduce((acc, habit) => acc + calculateCurrentStreak(habit.history), 0) / habits.length
    ),
    averageCompletion: Math.round(
      habits.reduce((acc, habit) => acc + calculateCompletionPercentage(habit.history, 7), 0) / habits.length
    ),
    completedToday: habits.filter(habit => {
      const today = new Date().toISOString().split('T')[0];
      return habit.history[today] === true;
    }).length
  };

  // Get chart data for selected habit or overall
  const getChartData = () => {
    if (selectedHabit) {
      return timeRange === 'week' 
        ? getWeeklyData(selectedHabit.history)
        : getMonthlyData(selectedHabit.history);
    }
    
    // Overall data (average of all habits)
    const allData = habits.map(habit => 
      timeRange === 'week' 
        ? getWeeklyData(habit.history)
        : getMonthlyData(habit.history)
    );
    
    // Calculate average completion for each day
    const averageData = [];
    const days = timeRange === 'week' ? 7 : 30;
    
    for (let i = 0; i < days; i++) {
      const dayData = allData.map(data => data[i]?.completed || 0);
      const average = dayData.length > 0 ? dayData.reduce((a, b) => a + b, 0) / dayData.length : 0;
      
      averageData.push({
        day: timeRange === 'week' 
          ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][i]
          : i + 1,
        completed: Math.round(average * 100) / 100
      });
    }
    
    return averageData;
  };

  const chartData = getChartData();

  // Color palette for charts
  const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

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
            Statistics Dashboard
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Track your progress and identify patterns
          </p>
        </div>
        
        {/* Controls */}
        <div className="flex space-x-4">
          <select
            value={selectedHabit ? selectedHabit.id : 'overall'}
            onChange={(e) => {
              const habit = habits.find(h => h.id === e.target.value);
              setSelectedHabit(habit || null);
            }}
            className="input-field w-48"
          >
            <option value="overall">Overall Statistics</option>
            {habits.map(habit => (
              <option key={habit.id} value={habit.id}>
                {habit.title}
              </option>
            ))}
          </select>
          
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input-field w-32"
          >
            <option value="week">Week</option>
            <option value="month">Month</option>
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div
          whileHover={{ y: -2 }}
          className="card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Habits</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {overallStats.totalHabits}
              </p>
            </div>
            <Target className="h-8 w-8 text-primary-600" />
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Completed Today</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {overallStats.completedToday}/{overallStats.totalHabits}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-green-600" />
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Streak</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {overallStats.averageStreak} days
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-600" />
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Weekly Completion</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {overallStats.averageCompletion}%
              </p>
            </div>
            <BarChart3 className="h-8 w-8 text-purple-600" />
          </div>
        </motion.div>
      </div>

      {/* Chart */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {selectedHabit ? `${selectedHabit.title} - ${timeRange === 'week' ? 'Weekly' : 'Monthly'} Progress` : `Overall ${timeRange === 'week' ? 'Weekly' : 'Monthly'} Progress`}
        </h3>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="day" 
                stroke="#6B7280"
                fontSize={12}
              />
              <YAxis 
                stroke="#6B7280"
                fontSize={12}
                domain={[0, 1]}
                tickFormatter={(value) => `${Math.round(value * 100)}%`}
              />
              <Tooltip 
                formatter={(value) => [`${Math.round(value * 100)}%`, 'Completion']}
                labelStyle={{ color: '#374151' }}
                contentStyle={{ 
                  backgroundColor: '#ffffff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar 
                dataKey="completed" 
                fill="#3B82F6"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Individual Habit Stats */}
      {selectedHabit && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <motion.div
            whileHover={{ y: -2 }}
            className="card p-6"
          >
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Current Streak</h4>
            <p className="text-3xl font-bold text-primary-600">
              {calculateCurrentStreak(selectedHabit.history)} days
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -2 }}
            className="card p-6"
          >
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Longest Streak</h4>
            <p className="text-3xl font-bold text-green-600">
              {calculateLongestStreak(selectedHabit.history)} days
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -2 }}
            className="card p-6"
          >
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Weekly Completion</h4>
            <p className="text-3xl font-bold text-purple-600">
              {calculateCompletionPercentage(selectedHabit.history, 7)}%
            </p>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
