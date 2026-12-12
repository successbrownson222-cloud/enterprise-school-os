export default function StatCard({ title, value, change }) {
  return (
    <div className="stat-card">
      <p>{title}</p>
      <h2>{value}</h2>
      {change && <p style={{ color: '#16a34a' }}>{change}</p>}
    </div>
  )
}