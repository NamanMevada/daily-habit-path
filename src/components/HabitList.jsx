import React, { useState, useMemo } from 'react'
import { useHabits } from '../context/HabitContext'
import HabitItem from './HabitItem'
import { 
  Plus, 
  Search, 
  Filter,
  SortAsc,
  ListChecks
} from 'lucide-react'
import { getTodayString } from '../utils/helpers'
import './HabitList.css'

function HabitList({ filter = 'today', onEditHabit, onAddHabit }) {
  const { habits } = useHabits()
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [filterCategory, setFilterCategory] = useState('all')

  const filteredHabits = useMemo(() => {
    let result = [...habits]

    // Filter by today's schedule
    if (filter === 'today') {
      const dayOfWeek = new Date().getDay()
      const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
      result = result.filter(habit => 
        habit.frequency === 'daily' || habit.days?.includes(days[dayOfWeek])
      )
    }

    // Filter by search query
    if (searchQuery) {
      result = result.filter(habit =>
        habit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        habit.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Filter by category
    if (filterCategory !== 'all') {
      result = result.filter(habit => habit.category === filterCategory)
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'category':
          return a.category.localeCompare(b.category)
        case 'created':
          return new Date(b.createdAt) - new Date(a.createdAt)
        default:
          return 0
      }
    })

    return result
  }, [habits, filter, searchQuery, sortBy, filterCategory])

  const categories = useMemo(() => {
    const cats = new Set(habits.map(h => h.category))
    return ['all', ...Array.from(cats)]
  }, [habits])

  if (habits.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <ListChecks size={48} />
        </div>
        <h3>No habits yet</h3>
        <p>Start building better habits by creating your first one!</p>
        <button className="btn btn-primary" onClick={onAddHabit}>
          <Plus size={20} />
          Create First Habit
        </button>
      </div>
    )
  }

  return (
    <div className="habit-list-container">
      {/* Toolbar */}
      <div className="habit-list-toolbar">
        {/* Search */}
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search habits..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Filters */}
        <div className="toolbar-actions">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            {categories.filter(c => c !== 'all').map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="name">Sort by Name</option>
            <option value="category">Sort by Category</option>
            <option value="created">Sort by Created</option>
          </select>
        </div>
      </div>

      {/* Habits Count */}
      <div className="habits-count">
        <span>{filteredHabits.length} habit{filteredHabits.length !== 1 ? 's' : ''}</span>
        {filter === 'today' && (
          <span className="count-label">scheduled for today</span>
        )}
      </div>

      {/* Habits Grid */}
      {filteredHabits.length > 0 ? (
        <div className="habits-grid">
          {filteredHabits.map((habit, index) => (
            <HabitItem
              key={habit.id}
              habit={habit}
              onEdit={() => onEditHabit(habit)}
              style={{ animationDelay: `${index * 50}ms` }}
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>No habits found matching your criteria</p>
          <button 
            className="btn btn-secondary"
            onClick={() => {
              setSearchQuery('')
              setFilterCategory('all')
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  )
}

export default HabitList