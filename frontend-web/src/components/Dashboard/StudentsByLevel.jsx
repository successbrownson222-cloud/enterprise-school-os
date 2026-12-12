export default function StudentsByLevel() {
  const levels = [
    { name: 'Kindergarten', count: 1250, color: '#2563eb' },
    { name: 'Primary', count: 3400, color: '#16a34a' },
    { name: 'Secondary', count: 4800, color: '#f59e0b' },
    { name: 'University', count: 2900, color: '#9333ea' },
  ]
  const total = 12350
  return (
    <div className="chart-card">
      <h3>👥 Students by Level</h3>
      <p style={{ marginBottom: '12px' }}>Total: <b>{total.toLocaleString()} students</b></p>
      {levels.map((l) => (
        <div className="bar-row" key={l.name}>
          <span>{l.name}</span>
          <div className="bar" style={{ width: `${(l.count / total) * 100}%`, background: l.color }}>
            {l.count.toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  )
}