import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, BarChart3, Lightbulb, Home } from 'lucide-react';
import { HabitsProvider } from './context/HabitsContext.js';
import Header from './components/Header.jsx';
import HabitList from './components/HabitList.jsx';
import StatsDashboard from './components/StatsDashboard.jsx';
import NudgesPanel from './components/NudgesPanel.jsx';
import Footer from './components/Footer.jsx';

// Navigation items
const navItems = [
  { id: 'habits', label: 'Habits', icon: Home },
  { id: 'stats', label: 'Statistics', icon: BarChart3 },
  { id: 'nudges', label: 'Nudges', icon: Lightbulb }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('habits');

  const renderContent = () => {
    switch (activeTab) {
      case 'habits':
        return <HabitList />;
      case 'stats':
        return <StatsDashboard />;
      case 'nudges':
        return <NudgesPanel />;
      default:
        return <HabitList />;
    }
  };

  return (
    <HabitsProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        
        {/* Navigation Tabs */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex space-x-8">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                      activeTab === item.id
                        ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </HabitsProvider>
  );
}
