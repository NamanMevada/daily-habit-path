import React, { useState } from 'react'
import { useHabits } from '../context/HabitContext'
import { 
  Check, 
  Edit2, 
  Trash2, 
  MoreVertical,
  Flame,
  Calendar,
  Target
} from 'lucide-react'
import { getTodayString, getCategoryColor, getCategoryIcon, getCompletionRate } from '../utils/helpers'
import './HabitItem.css'

function HabitItem({ habit, onEdit, style }) {
  const { toggleHabit, deleteHabit, getStreak } = useHabits()
  const [showMenu, setShowMenu] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const today = getTodayString()
  const isCompletedToday = habit.completedDates?.includes(today)
  const streak = getStreak(habit.id)
  const completionRate = getCompletionRate(habit)
  const color = habit.color || getCategoryColor(habit.category)

  const handleToggle = () => {
    toggleHabit(habit.id, today)
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      setIsDeleting(true)
      setTimeout(() => {
        deleteHabit(habit.id)
      }, 300)
    }
  }

  const handleMenuClick = (e) => {
    e.stopPropagation()
    setShowMenu(!showMenu)
  }

  return (
    <div 
      className={`habit-item ${isCompletedToday ? 'completed' : ''} ${isDeleting ? 'deleting' : ''}`}
      style={{ 
        ...style,
        '--habit-color': color 
      }}
    >
      {/* Color Accent */}
      <div className="habit-accent" />

      {/* Main Content */}
      <div className="habit-content">
        {/* Header */}
        <div className="habit-header">
          <div className="habit-category">
            <span className="category-icon">{getCategoryIcon(habit.category)}</span>
            <span className="category-name">{habit.category}</span>
          </div>
          
          {/* Menu */}
          <div className="habit-menu-container">
            <button 
              className="btn btn-icon habit-menu-btn"
              onClick={handleMenuClick}
            >
              <MoreVertical size={18} />
            </button>
            
            {showMenu && (
              <>
                <div className="menu-overlay" onClick={() => setShowMenu(false)} />
                <div className="habit-dropdown">
                  <button onClick={() => { onEdit(); setShowMenu(false); }}>
                    <Edit2 size={16} />
                    Edit
                  </button>
                  <button className="danger" onClick={handleDelete}>
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="habit-body">
          <h3 className="habit-name">{habit.name}</h3>
          {habit.description && (
            <p className="habit-description">{habit.description}</p>
          )}
          {habit.goal && (
            <div className="habit-goal">
              <Target size={14} />
              <span>{habit.goal}</span>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="habit-stats">
          <div className="stat">
            <Flame size={16} className="stat-icon fire" />
            <span>{streak} day streak</span>
          </div>
          <div className="stat">
            <Calendar size={16} className="stat-icon" />
            <span>{completionRate}% this month</span>
          </div>
        </div>

        {/* Footer */}
        <div className="habit-footer">
          <div className="habit-frequency">
            {habit.frequency === 'daily' ? 'Every day' : habit.days?.join(', ').toUpperCase()}
          </div>
          
          <button 
            className={`complete-btn ${isCompletedToday ? 'completed' : ''}`}
            onClick={handleToggle}
          >
            <div className="check-circle">
              <Check size={20} />
            </div>
            <span>{isCompletedToday ? 'Done!' : 'Mark Complete'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default HabitItem