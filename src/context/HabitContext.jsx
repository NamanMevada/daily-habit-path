import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { getTodayString, getWeekDates } from '../utils/helpers'

// Initial State
const initialState = {
  habits: [],
  theme: 'dark'
}

// Action Types
const ACTIONS = {
  ADD_HABIT: 'ADD_HABIT',
  UPDATE_HABIT: 'UPDATE_HABIT',
  DELETE_HABIT: 'DELETE_HABIT',
  TOGGLE_HABIT: 'TOGGLE_HABIT',
  SET_HABITS: 'SET_HABITS',
  TOGGLE_THEME: 'TOGGLE_THEME'
}

// Reducer
function habitReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_HABITS:
      return { ...state, habits: action.payload }
    
    case ACTIONS.ADD_HABIT:
      return { 
        ...state, 
        habits: [...state.habits, action.payload] 
      }
    
    case ACTIONS.UPDATE_HABIT:
      return {
        ...state,
        habits: state.habits.map(habit =>
          habit.id === action.payload.id 
            ? { ...habit, ...action.payload.updates }
            : habit
        )
      }
    
    case ACTIONS.DELETE_HABIT:
      return {
        ...state,
        habits: state.habits.filter(habit => habit.id !== action.payload)
      }
    
    case ACTIONS.TOGGLE_HABIT:
      return {
        ...state,
        habits: state.habits.map(habit => {
          if (habit.id !== action.payload.habitId) return habit
          
          const completedDates = habit.completedDates || []
          const dateIndex = completedDates.indexOf(action.payload.date)
          
          if (dateIndex > -1) {
            // Remove date
            return {
              ...habit,
              completedDates: completedDates.filter(d => d !== action.payload.date)
            }
          } else {
            // Add date
            return {
              ...habit,
              completedDates: [...completedDates, action.payload.date]
            }
          }
        })
      }
    
    case ACTIONS.TOGGLE_THEME:
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' }
    
    default:
      return state
  }
}

// Context
const HabitContext = createContext()

// Provider
export function HabitProvider({ children }) {
  const [state, dispatch] = useReducer(habitReducer, initialState)

  // Load from localStorage
  useEffect(() => {
    const savedHabits = localStorage.getItem('habits')
    const savedTheme = localStorage.getItem('theme')
    
    if (savedHabits) {
      dispatch({ type: ACTIONS.SET_HABITS, payload: JSON.parse(savedHabits) })
    }
    
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme)
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(state.habits))
  }, [state.habits])

  useEffect(() => {
    localStorage.setItem('theme', state.theme)
    document.documentElement.setAttribute('data-theme', state.theme)
  }, [state.theme])

  // Actions
  const addHabit = (habitData) => {
    const newHabit = {
      id: uuidv4(),
      ...habitData,
      completedDates: [],
      createdAt: new Date().toISOString()
    }
    dispatch({ type: ACTIONS.ADD_HABIT, payload: newHabit })
  }

  const updateHabit = (id, updates) => {
    dispatch({ type: ACTIONS.UPDATE_HABIT, payload: { id, updates } })
  }

  const deleteHabit = (id) => {
    dispatch({ type: ACTIONS.DELETE_HABIT, payload: id })
  }

  const toggleHabit = (habitId, date = getTodayString()) => {
    dispatch({ type: ACTIONS.TOGGLE_HABIT, payload: { habitId, date } })
  }

  const toggleTheme = () => {
    dispatch({ type: ACTIONS.TOGGLE_THEME })
  }

  // Computed values
  const getTodayProgress = () => {
    const today = getTodayString()
    const todayHabits = state.habits.filter(habit => {
      const dayOfWeek = new Date().getDay()
      const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
      return habit.frequency === 'daily' || habit.days?.includes(days[dayOfWeek])
    })
    
    if (todayHabits.length === 0) return { completed: 0, total: 0, percentage: 0 }
    
    const completed = todayHabits.filter(habit => 
      habit.completedDates?.includes(today)
    ).length
    
    return {
      completed,
      total: todayHabits.length,
      percentage: Math.round((completed / todayHabits.length) * 100)
    }
  }

  const getStreak = (habitId) => {
    const habit = state.habits.find(h => h.id === habitId)
    if (!habit || !habit.completedDates?.length) return 0
    
    const sortedDates = [...habit.completedDates].sort().reverse()
    let streak = 0
    let currentDate = new Date()
    
    for (let i = 0; i < 365; i++) {
      const dateStr = currentDate.toISOString().split('T')[0]
      if (sortedDates.includes(dateStr)) {
        streak++
      } else if (i > 0) {
        break
      }
      currentDate.setDate(currentDate.getDate() - 1)
    }
    
    return streak
  }

  const getLongestStreak = () => {
    let maxStreak = 0
    state.habits.forEach(habit => {
      const streak = getStreak(habit.id)
      if (streak > maxStreak) maxStreak = streak
    })
    return maxStreak
  }

  const getWeeklyCompletion = () => {
    const weekDates = getWeekDates()
    let totalPossible = 0
    let totalCompleted = 0
    
    state.habits.forEach(habit => {
      weekDates.forEach(date => {
        totalPossible++
        if (habit.completedDates?.includes(date)) {
          totalCompleted++
        }
      })
    })
    
    return totalPossible > 0 
      ? Math.round((totalCompleted / totalPossible) * 100) 
      : 0
  }

  const value = {
    habits: state.habits,
    theme: state.theme,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabit,
    toggleTheme,
    getTodayProgress,
    getStreak,
    getLongestStreak,
    getWeeklyCompletion
  }

  return (
    <HabitContext.Provider value={value}>
      {children}
    </HabitContext.Provider>
  )
}

// Custom Hook
export function useHabits() {
  const context = useContext(HabitContext)
  if (!context) {
    throw new Error('useHabits must be used within a HabitProvider')
  }
  return context
}