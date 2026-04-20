import TaskItem from './TaskItem'

export default function TaskList({ tasks, filter, onToggle, onDelete }) {
  const filtered = tasks.filter(t => {
    if (filter === 'pending')   return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  if (filtered.length === 0) {
    return <p className="empty">No hay tareas aquí 🎉</p>
  }

  return (
    <ul className="task-list">
      {filtered.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
