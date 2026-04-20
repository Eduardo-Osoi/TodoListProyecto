const BASE_URL = 'http://localhost:8000/api/tasks'

export async function fetchTasks() {
  const res = await fetch(`${BASE_URL}/`)
  if (!res.ok) throw new Error('Error al cargar las tareas')
  return res.json()
}

export async function fetchStats() {
  const res = await fetch(`${BASE_URL}/stats`)
  if (!res.ok) throw new Error('Error al cargar estadísticas')
  return res.json()
}

export async function createTask(title, description = '') {
  const res = await fetch(`${BASE_URL}/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description }),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.detail || 'Error al crear la tarea')
  }
  return res.json()
}

export async function toggleTask(id, completed) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed }),
  })
  if (!res.ok) throw new Error('Error al actualizar la tarea')
  return res.json()
}

export async function deleteTask(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Error al eliminar la tarea')
}
