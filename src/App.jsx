import React, { useState } from 'react'
import { useHabits } from './context/HabitContext'
import Header from './components/Header'
import Stats from './components/Stats'
import HabitForm from './components/HabitForm'
import HabitList from './components/HabitList'
import WeekView from './components/WeekView'
import Modal from './components/Modal'
import './App.css'

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingHabit, setEditingHabit] = useState(null)
  const [activeTab, setActiveTab] = useState('today')
  const { habits } = useHabits()

  const handleAddHabit = () => {
    setEditingHabit(null)
    setIsFormOpen(true)
  }

  const handleEditHabit = (habit) => {
    setEditingHabit(habit)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingHabit(null)
  }

  return (
    <div className="app">
      <Header onAddHabit={handleAddHabit} />
      
      <main className="main-content">
        <div className="container">
          {/* Stats Section */}
          <Stats />
          
          {/* Tab Navigation */}
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'today' ? 'active' : ''}`}
              onClick={() => setActiveTab('today')}
            >
              Today's Habits
            </button>
            <button 
              className={`tab ${activeTab === 'week' ? 'active' : ''}`}
              onClick={() => setActiveTab('week')}
            >
              Week Overview
            </button>
            <button 
              className={`tab ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Habits
            </button>
          </div>
          
          {/* Content Based on Tab */}
          <div className="tab-content">
            {activeTab === 'today' && (
              <HabitList 
                filter="today" 
                onEditHabit={handleEditHabit}
                onAddHabit={handleAddHabit}
              />
            )}
            {activeTab === 'week' && <WeekView />}
            {activeTab === 'all' && (
              <HabitList 
                filter="all" 
                onEditHabit={handleEditHabit}
                onAddHabit={handleAddHabit}
              />
            )}
          </div>
        </div>
      </main>

      {/* Add/Edit Habit Modal */}
      <Modal isOpen={isFormOpen} onClose={handleCloseForm}>
        <HabitForm 
          habit={editingHabit} 
          onClose={handleCloseForm} 
        />
      </Modal>
    </div>
  )
}

export default App