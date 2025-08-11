import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Target, TrendingUp, Check, Heart, BookOpen, Coffee, Dumbbell, Music, Camera } from 'lucide-react';
import { useHabits } from '../context/HabitsContext.js';

const ICONS = [
  { name: 'target', component: Target, label: 'Target' },
  { name: 'trending-up', component: TrendingUp, label: 'Trending' },
  { name: 'check', component: Check, label: 'Check' },
  { name: 'heart', component: Heart, label: 'Heart' },
  { name: 'book-open', component: BookOpen, label: 'Book' },
  { name: 'coffee', component: Coffee, label: 'Coffee' },
  { name: 'dumbbell', component: Dumbbell, label: 'Fitness' },
  { name: 'music', component: Music, label: 'Music' },
  { name: 'camera', component: Camera, label: 'Camera' }
];

const COLORS = [
  '#3B82F6', // Blue
  '#10B981', // Green
  '#F59E0B', // Yellow
  '#EF4444', // Red
  '#8B5CF6', // Purple
  '#F97316', // Orange
  '#06B6D4', // Cyan
  '#EC4899', // Pink
  '#84CC16', // Lime
  '#6B7280'  // Gray
];

export default function AddHabitForm({ habit, onClose }) {
  const { addHabit, updateHabit } = useHabits();
  const [formData, setFormData] = useState({
    title: '',
    icon: 'target',
    color: '#3B82F6'
  });

  useEffect(() => {
    if (habit) {
      setFormData({
        title: habit.title,
        icon: habit.icon,
        color: habit.color
      });
    }
  }, [habit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      alert('Please enter a habit title');
      return;
    }

    if (habit) {
      // Update existing habit
      updateHabit({
        ...habit,
        ...formData
      });
    } else {
      // Add new habit
      addHabit(formData);
    }
    
    onClose();
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="card w-full max-w-md p-6"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {habit ? 'Edit Habit' : 'Add New Habit'}
            </h2>
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Habit Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="e.g., Read 30 minutes, Exercise, Meditate"
                className="input-field"
                autoFocus
              />
            </div>

            {/* Icon Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Choose an Icon
              </label>
              <div className="grid grid-cols-3 gap-3">
                {ICONS.map((icon) => {
                  const IconComponent = icon.component;
                  return (
                    <button
                      key={icon.name}
                      type="button"
                      onClick={() => handleChange('icon', icon.name)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        formData.icon === icon.name
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                      }`}
                    >
                      <IconComponent className="h-6 w-6 mx-auto text-gray-600 dark:text-gray-300" />
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {icon.label}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Choose a Color
              </label>
              <div className="grid grid-cols-5 gap-3">
                {COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => handleChange('color', color)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      formData.color === color
                        ? 'border-gray-900 dark:border-white scale-110'
                        : 'border-gray-200 dark:border-gray-600 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary flex-1"
              >
                {habit ? 'Update Habit' : 'Add Habit'}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
