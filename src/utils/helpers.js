// Get today's date as string (YYYY-MM-DD)
export function getTodayString() {
  return new Date().toISOString().split('T')[0]
}

// Get date string for any date
export function getDateString(date) {
  return new Date(date).toISOString().split('T')[0]
}

// Get array of dates for current week
export function getWeekDates() {
  const dates = []
  const today = new Date()
  const dayOfWeek = today.getDay()
  const startOfWeek = new Date(today)
  startOfWeek.setDate(today.getDate() - dayOfWeek)
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek)
    date.setDate(startOfWeek.getDate() + i)
    dates.push(getDateString(date))
  }
  
  return dates
}

// Format date for display
export function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  })
}

// Get day name
export function getDayName(dateString, short = true) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    weekday: short ? 'short' : 'long'
  })
}

// Check if date is today
export function isToday(dateString) {
  return dateString === getTodayString()
}

// Get habit color based on category
export function getCategoryColor(category) {
  const colors = {
    health: '#22c55e',
    fitness: '#3b82f6',
    learning: '#8b5cf6',
    productivity: '#f59e0b',
    mindfulness: '#ec4899',
    social: '#06b6d4',
    finance: '#84cc16',
    creativity: '#f97316',
    default: '#6366f1'
  }
  return colors[category] || colors.default
}

// Habit icons by category
export function getCategoryIcon(category) {
  const icons = {
    health: '💪',
    fitness: '🏃',
    learning: '📚',
    productivity: '⚡',
    mindfulness: '🧘',
    social: '👥',
    finance: '💰',
    creativity: '🎨',
    default: '✨'
  }
  return icons[category] || icons.default
}

// Calculate completion rate for a habit
export function getCompletionRate(habit, days = 30) {
  if (!habit.completedDates?.length) return 0
  
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - days)
  
  const relevantDates = habit.completedDates.filter(date => 
    new Date(date) >= startDate
  )
  
  return Math.round((relevantDates.length / days) * 100)
}

// Get motivational message based on progress
export function getMotivationalMessage(percentage) {
  if (percentage === 100) return "🎉 Perfect day! You're crushing it!"
  if (percentage >= 80) return "🔥 Almost there! Keep the momentum!"
  if (percentage >= 50) return "💪 Halfway done! You've got this!"
  if (percentage >= 25) return "🌱 Good start! Keep going!"
  return "✨ Every journey begins with a single step!"
}

// Generate unique ID
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}