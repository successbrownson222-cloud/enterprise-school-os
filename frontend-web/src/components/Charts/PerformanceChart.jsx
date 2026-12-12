export default function PerformanceChart() {
  const data = [
    { level: 'Kindergarten', score: 88 },
    { level: 'Primary', score: 82 },
    { level: 'Secondary', score: 76 },
    { level: 'University', score: 84 },
  ]
  return (
    <div className="chart-card">
      <h3>🏆 Average Performance</h3>
      {data.map((d) => (
        <div className="bar-row" key={d.level}>
          <span>{d.level}</span>
          <div className="bar" style={{ width: `${d.score}%`, background: '#f59e0b' }}>{d.score}%</div>
        </div>
      ))}
    </div>
  )
}