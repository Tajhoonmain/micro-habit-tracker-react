import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <Target className="h-6 w-6 text-primary-600" />
            <span className="text-lg font-semibold text-gray-900 dark:text-white">
              Micro Habit Tracker
            </span>
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
            <span>Built with</span>
            <Heart className="h-4 w-4 text-red-500" />
            <span>using React & Tailwind</span>
          </div>
          
          <div className="text-sm text-gray-500 dark:text-gray-400">
            © 2024 Micro Habit Tracker. All rights reserved.
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-center text-gray-500 dark:text-gray-400">
            Data is stored locally in your browser. Your habits are private and secure.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
