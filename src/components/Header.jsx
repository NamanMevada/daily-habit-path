import React from 'react'
import { useHabits } from '../context/HabitContext'
import { 
  Plus, 
  Sun, 
  Moon, 
  Target,
  Menu,
  X
} from 'lucide-react'
import './Header.css'

function Header({ onAddHabit }) {
  const { theme, toggleTheme } = useHabits()
  const [menuOpen, setMenuOpen] = React.useState(false)

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="header-logo">
            <div className="logo-icon">
              <Target size={28} />
            </div>
            <div className="logo-text">
              <h1>Habit Tracker</h1>
              <p className="header-date">{today}</p>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="header-actions desktop-only">
            <button 
              className="btn btn-icon theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              className="btn btn-primary add-habit-btn"
              onClick={onAddHabit}
            >
              <Plus size={20} />
              <span>New Habit</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="btn btn-icon mobile-menu-btn mobile-only"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
          <button 
            className="btn btn-secondary mobile-menu-item"
            onClick={() => {
              toggleTheme()
              setMenuOpen(false)
            }}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          <button 
            className="btn btn-primary mobile-menu-item"
            onClick={() => {
              onAddHabit()
              setMenuOpen(false)
            }}
          >
            <Plus size={20} />
            <span>New Habit</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header