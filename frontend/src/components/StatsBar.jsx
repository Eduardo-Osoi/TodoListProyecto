export default function StatsBar({ stats }) {
  if (!stats) return null
  return (
    <div className="stats-bar">
      <div className="stat">
        <span className="stat-number">{stats.total}</span>
        <span className="stat-label">Total</span>
      </div>
      <div className="stat">
        <span className="stat-number pending">{stats.pending}</span>
        <span className="stat-label">Pendientes</span>
      </div>
      <div className="stat">
        <span className="stat-number done">{stats.completed}</span>
        <span className="stat-label">Completadas</span>
      </div>
    </div>
  )
}
