import { useState } from 'react'

export default function TaskForm({ onAdd }) {
  const [title, setTitle]       = useState('')
  const [desc, setDesc]         = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) {
      setError('El título es obligatorio')
      return
    }
    setError('')
    setLoading(true)
    try {
      await onAdd(title.trim(), desc.trim())
      setTitle('')
      setDesc('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Nueva tarea</h2>
      {error && <p className="form-error">{error}</p>}
      <input
        type="text"
        placeholder="¿Qué necesitas hacer?"
        value={title}
        onChange={e => setTitle(e.target.value)}
        disabled={loading}
      />
      <input
        type="text"
        placeholder="Descripción (opcional)"
        value={desc}
        onChange={e => setDesc(e.target.value)}
        disabled={loading}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Agregando…' : '+ Agregar'}
      </button>
    </form>
  )
}
