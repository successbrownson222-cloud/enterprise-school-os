export default function StatCard({ title, value, subtitle, color }) {
  return (
    <div className="stat-card" style={{ borderTop: `4px solid ${color}` }}>
      <p className="stat-title">{title}</p>
      <h2 className="stat-value">{value}</h2>
      <p className="stat-sub">{subtitle}</p>
    </div>
  )
}