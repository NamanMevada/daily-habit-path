import React, { useState, useEffect } from 'react'
import { useHabits } from '../context/HabitContext'
import { 
  X, 
  Save,
  Palette
} from 'lucide-react'
import { getCategoryColor } from '../utils/helpers'
import './HabitForm.css'

const CATEGORIES = [
  { id: 'health', label: 'Health', emoji: '💪' },
  { id: 'fitness', label: 'Fitness', emoji: '🏃' },
  { id: 'learning', label: 'Learning', emoji: '📚' },
  { id: 'productivity', label: 'Productivity', emoji: '⚡' },
  { id: 'mindfulness', label: 'Mindfulness', emoji: '🧘' },
  { id: 'social', label: 'Social', emoji: '👥' },
  { id: 'finance', label: 'Finance', emoji: '💰' },
  { id: 'creativity', label: 'Creativity', emoji: '🎨' }
]

const DAYS = [
  { id: 'sun', label: 'S' },
  { id: 'mon', label: 'M' },
  { id: 'tue', label: 'T' },
  { id: 'wed', label: 'W' },
  { id: 'thu', label: 'T' },
  { id: 'fri', label: 'F' },
  { id: 'sat', label: 'S' }
]

const COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#ef4444',
  '#f59e0b', '#22c55e', '#06b6d4', '#3b82f6'
]

function HabitForm({ habit, onClose }) {
  const { addHabit, updateHabit } = useHabits()
  const isEditing = !!habit

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'health',
    frequency: 'daily',
    days: ['mon', 'tue', 'wed', 'thu', 'fri'],
    color: '#6366f1',
    goal: '',
    reminder: ''
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (habit) {
      setFormData({
        name: habit.name || '',
        description: habit.description || '',
        category: habit.category || 'health',
        frequency: habit.frequency || 'daily',
        days: habit.days || ['mon', 'tue', 'wed', 'thu', 'fri'],
        color: habit.color || '#6366f1',
        goal: habit.goal || '',
        reminder: habit.reminder || ''
      })
    }
  }, [habit])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleDayToggle = (dayId) => {
    setFormData(prev => ({
      ...prev,
      days: prev.days.includes(dayId)
        ? prev.days.filter(d => d !== dayId)
        : [...prev.days, dayId]
    }))
  }

  const handleColorSelect = (color) => {
    setFormData(prev => ({ ...prev, color }))
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) {
      newErrors.name = 'Habit name is required'
    }
    if (formData.frequency === 'custom' && formData.days.length === 0) {
      newErrors.days = 'Select at least one day'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const habitData = {
      ...formData,
      name: formData.name.trim(),
      description: formData.description.trim()
    }

    if (isEditing) {
      updateHabit(habit.id, habitData)
    } else {
      addHabit(habitData)
    }

    onClose()
  }

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>{isEditing ? 'Edit Habit' : 'Create New Habit'}</h2>
        <button type="button" className="btn btn-icon" onClick={onClose}>
          <X size={24} />
        </button>
      </div>

      <div className="form-body">
        {/* Habit Name */}
        <div className="form-group">
          <label htmlFor="name">Habit Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Morning Meditation"
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        {/* Description */}
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Add a description for your habit..."
            rows={3}
          />
        </div>

        {/* Category */}
        <div className="form-group">
          <label>Category</label>
          <div className="category-grid">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                type="button"
                className={`category-btn ${formData.category === cat.id ? 'active' : ''}`}
                onClick={() => setFormData(prev => ({ ...prev, category: cat.id }))}
                style={{
                  '--cat-color': getCategoryColor(cat.id)
                }}
              >
                <span className="category-emoji">{cat.emoji}</span>
                <span className="category-label">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Frequency */}
        <div className="form-group">
          <label>Frequency</label>
          <div className="frequency-options">
            <button
              type="button"
              className={`frequency-btn ${formData.frequency === 'daily' ? 'active' : ''}`}
              onClick={() => setFormData(prev => ({ ...prev, frequency: 'daily' }))}
            >
              Daily
            </button>
            <button
              type="button"
              className={`frequency-btn ${formData.frequency === 'custom' ? 'active' : ''}`}
              onClick={() => setFormData(prev => ({ ...prev, frequency: 'custom' }))}
            >
              Custom Days
            </button>
          </div>
        </div>

        {/* Custom Days */}
        {formData.frequency === 'custom' && (
          <div className="form-group">
            <label>Select Days</label>
            <div className="days-selector">
              {DAYS.map(day => (
                <button
                  key={day.id}
                  type="button"
                  className={`day-btn ${formData.days.includes(day.id) ? 'active' : ''}`}
                  onClick={() => handleDayToggle(day.id)}
                >
                  {day.label}
                </button>
              ))}
            </div>
            {errors.days && <span className="error-message">{errors.days}</span>}
          </div>
        )}

        {/* Color */}
        <div className="form-group">
          <label>
            <Palette size={16} /> Color
          </label>
          <div className="color-selector">
            {COLORS.map(color => (
              <button
                key={color}
                type="button"
                className={`color-btn ${formData.color === color ? 'active' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => handleColorSelect(color)}
              />
            ))}
          </div>
        </div>

        {/* Goal */}
        <div className="form-group">
          <label htmlFor="goal">Goal (Optional)</label>
          <input
            type="text"
            id="goal"
            name="goal"
            value={formData.goal}
            onChange={handleChange}
            placeholder="e.g., 30 minutes, 10 pages"
          />
        </div>
      </div>

      <div className="form-footer">
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          <Save size={18} />
          {isEditing ? 'Save Changes' : 'Create Habit'}
        </button>
      </div>
    </form>
  )
}

export default HabitForm