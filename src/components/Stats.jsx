import React from 'react'
import { useHabits } from '../context/HabitContext'
import ProgressRing from './ProgressRing'
import { 
  Target, 
  Flame, 
  TrendingUp, 
  Award,
  CheckCircle2
} from 'lucide-react'
import { getMotivationalMessage } from '../utils/helpers'
import './Stats.css'

function Stats() {
  const { 
    habits, 
    getTodayProgress, 
    getLongestStreak, 
    getWeeklyCompletion 
  } = useHabits()

  const todayProgress = getTodayProgress()
  const longestStreak = getLongestStreak()
  const weeklyCompletion = getWeeklyCompletion()
  const totalHabits = habits.length

  const stats = [
    {
      id: 'today',
      label: "Today's Progress",
      value: `${todayProgress.completed}/${todayProgress.total}`,
      percentage: todayProgress.percentage,
      icon: <Target size={24} />,
      color: 'var(--primary)',
      showRing: true
    },
    {
      id: 'streak',
      label: 'Best Streak',
      value: `${longestStreak} days`,
      icon: <Flame size={24} />,
      color: 'var(--warning)'
    },
    {
      id: 'weekly',
      label: 'Weekly Rate',
      value: `${weeklyCompletion}%`,
      icon: <TrendingUp size={24} />,
      color: 'var(--success)'
    },
    {
      id: 'total',
      label: 'Total Habits',
      value: totalHabits,
      icon: <Award size={24} />,
      color: 'var(--secondary)'
    }
  ]

  return (
    <section className="stats-section">
      {/* Motivation Message */}
      <div className="motivation-banner">
        <CheckCircle2 size={24} />
        <p>{getMotivationalMessage(todayProgress.percentage)}</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.id} className="stat-card">
            <div 
              className="stat-icon" 
              style={{ 
                background: `${stat.color}20`,
                color: stat.color 
              }}
            >
              {stat.icon}
            </div>
            <div className="stat-info">
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value">{stat.value}</span>
            </div>
            {stat.showRing && (
              <div className="stat-ring">
                <ProgressRing 
                  percentage={stat.percentage} 
                  size={60}
                  strokeWidth={6}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats