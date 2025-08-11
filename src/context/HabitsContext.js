import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

// Initial state
const initialState = {
  habits: [],
  settings: {
    theme: 'light',
    showStats: true,
    showNudges: true
  }
};

// Action types
const ACTIONS = {
  ADD_HABIT: 'ADD_HABIT',
  UPDATE_HABIT: 'UPDATE_HABIT',
  DELETE_HABIT: 'DELETE_HABIT',
  TOGGLE_HABIT: 'TOGGLE_HABIT',
  UPDATE_SETTINGS: 'UPDATE_SETTINGS',
  LOAD_DATA: 'LOAD_DATA'
};

// Reducer function
function habitsReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_HABIT:
      return {
        ...state,
        habits: [...state.habits, action.payload]
      };
    
    case ACTIONS.UPDATE_HABIT:
      return {
        ...state,
        habits: state.habits.map(habit => 
          habit.id === action.payload.id ? action.payload : habit
        )
      };
    
    case ACTIONS.DELETE_HABIT:
      return {
        ...state,
        habits: state.habits.filter(habit => habit.id !== action.payload)
      };
    
    case ACTIONS.TOGGLE_HABIT:
      return {
        ...state,
        habits: state.habits.map(habit => {
          if (habit.id === action.payload.habitId) {
            const newHistory = { ...habit.history };
            newHistory[action.payload.date] = action.payload.completed;
            return {
              ...habit,
              history: newHistory
            };
          }
          return habit;
        })
      };
    
    case ACTIONS.UPDATE_SETTINGS:
      return {
        ...state,
        settings: { ...state.settings, ...action.payload }
      };
    
    case ACTIONS.LOAD_DATA:
      return {
        ...state,
        ...action.payload
      };
    
    default:
      return state;
  }
}

// Create context
const HabitsContext = createContext();

// Provider component
export function HabitsProvider({ children }) {
  const [storedData, setStoredData] = useLocalStorage('habits-data', initialState);
  const [state, dispatch] = useReducer(habitsReducer, storedData);

  // Sync state with LocalStorage
  useEffect(() => {
    setStoredData(state);
  }, [state, setStoredData]);

  // Actions
  const addHabit = (habit) => {
    const newHabit = {
      ...habit,
      id: Date.now().toString(),
      history: {},
      createdAt: new Date().toISOString()
    };
    dispatch({ type: ACTIONS.ADD_HABIT, payload: newHabit });
  };

  const updateHabit = (habit) => {
    dispatch({ type: ACTIONS.UPDATE_HABIT, payload: habit });
  };

  const deleteHabit = (habitId) => {
    dispatch({ type: ACTIONS.DELETE_HABIT, payload: habitId });
  };

  const toggleHabit = (habitId, date, completed) => {
    dispatch({ 
      type: ACTIONS.TOGGLE_HABIT, 
      payload: { habitId, date, completed } 
    });
  };

  const updateSettings = (settings) => {
    dispatch({ type: ACTIONS.UPDATE_SETTINGS, payload: settings });
  };

  const value = {
    habits: state.habits,
    settings: state.settings,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabit,
    updateSettings
  };

  return (
    <HabitsContext.Provider value={value}>
      {children}
    </HabitsContext.Provider>
  );
}

// Custom hook to use the context
export function useHabits() {
  const context = useContext(HabitsContext);
  if (!context) {
    throw new Error('useHabits must be used within a HabitsProvider');
  }
  return context;
}
