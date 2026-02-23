import React from 'react'
import { useHabits } from '../context/HabitContext'
import { getWeekDates, getDayName, isToday, getCategoryColor } from '../utils/helpers'
import { Check, X } from 'lucide-react'
import './WeekView.css'

function WeekView() {
  const { habits, toggleHabit } = useHabits()
  const weekDates = getWeekDates()

  if (habits.length === 0) {
    return (
      <div className="week-view-empty">
        <p>Add some habits to see your weekly overview</p>
      </div>
    )
  }

  const handleToggle = (habitId, date) => {
    toggleHabit(habitId, date)
  }

  return (
    <div className="week-view">
      <div className="week-view-table-wrapper">
        <table className="week-view-table">
          <thead>
            <tr>
              <th className="habit-name-header">Habit</th>
              {weekDates.map(date => (
                <th 
                  key={date} 
                  className={`day-header ${isToday(date) ? 'today' : ''}`}
                >
                  <span className="day-name">{getDayName(date)}</span>
                  <span className="day-number">{new Date(date).getDate()}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {habits.map(habit => (
              <tr key={habit.id}>
                <td className="habit-name-cell">
                  <div 
                    className="habit-color-dot"
                    style={{ background: habit.color || getCategoryColor(habit.category) }}
                  />
                  <span className="habit-name-text">{habit.name}</span>
                </td>
                {weekDates.map(date => {
                  const isCompleted = habit.completedDates?.includes(date)
                  const isPast = new Date(date) < new Date(new Date().toDateString())
                  const isTodayDate = isToday(date)
                  
                  return (
                    <td 
                      key={date} 
                      className={`day-cell ${isTodayDate ? 'today' : ''}`}
                    >
                      <button
                        className={`day-check ${isCompleted ? 'completed' : ''} ${isPast && !isCompleted ? 'missed' : ''}`}
                        onClick={() => handleToggle(habit.id, date)}
                        disabled={new Date(date) > new Date()}
                      >
                        {isCompleted ? (
                          <Check size={16} />
                        ) : isPast ? (
                          <X size={16} />
                        ) : null}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="week-view-legend">
        <div className="legend-item">
          <div className="legend-dot completed" />
          <span>Completed</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot missed" />
          <span>Missed</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot pending" />
          <span>Pending</span>
        </div>
      </div>
    </div>
  )
}

export default WeekView