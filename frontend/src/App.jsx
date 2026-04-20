import { useState, useEffect } from 'react'
import StatsBar from './components/StatsBar'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { fetchTasks, fetchStats, createTask, toggleTask, deleteTask } from './services/api'

export default function App() {
  const [tasks, setTasks]   = useState([])
  const [stats, setStats]   = useState(null)
  const [filter, setFilter] = useState('all')
  const [error, setError]   = useState('')

  async function loadAll() {
    try {
      const [t, s] = await Promise.all([fetchTasks(), fetchStats()])
      setTasks(t)
      setStats(s)
    } catch {
      setError('No se pudo conectar con el servidor. ¿Está corriendo el backend?')
    }
  }

  useEffect(() => { loadAll() }, [])

  async function handleAdd(title, description) {
    await createTask(title, description)
    await loadAll()
  }

  async function handleToggle(id, completed) {
    await toggleTask(id, completed)
    await loadAll()
  }

  async function handleDelete(id) {
    await deleteTask(id)
    await loadAll()
  }

  return (
    <div className="app">
      <header>
        <h1>📝 Todo App</h1>
        <p className="subtitle">React + FastAPI + SQLite</p>
      </header>

      {error && <div className="global-error">{error}</div>}

      <StatsBar stats={stats} />
      <TaskForm onAdd={handleAdd} />

      <div className="filter-bar">
        {['all', 'pending', 'completed'].map(f => (
          <button
            key={f}
            className={filter === f ? 'active' : ''}
            onClick={() => setFilter(f)}
          >
            {{ all: 'Todas', pending: 'Pendientes', completed: 'Completadas' }[f]}
          </button>
        ))}
      </div>

      <TaskList
        tasks={tasks}
        filter={filter}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  )
}
