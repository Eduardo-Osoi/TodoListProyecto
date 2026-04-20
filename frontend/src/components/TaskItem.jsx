export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id, !task.completed)}
      />
      <div className="task-text">
        <span className="task-title">{task.title}</span>
        {task.description && (
          <span className="task-desc">{task.description}</span>
        )}
      </div>
      <button
        className="btn-delete"
        onClick={() => onDelete(task.id)}
        title="Eliminar"
      >
        ✕
      </button>
    </li>
  )
}
