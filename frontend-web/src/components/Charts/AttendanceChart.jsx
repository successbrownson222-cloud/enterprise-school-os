export default function AttendanceChart() {
  const data = [
    { day: 'Mon', pct: 94 },
    { day: 'Tue', pct: 92 },
    { day: 'Wed', pct: 89 },
    { day: 'Thu', pct: 93 },
    { day: 'Fri', pct: 90 },
  ]
  return (
    <div className="chart-card">
      <h3>📅 Attendance This Week</h3>
      {data.map((d) => (
        <div className="bar-row" key={d.day}>
          <span>{d.day}</span>
          <div className="bar" style={{ width: `${d.pct}%`, background: '#16a34a' }}>{d.pct}%</div>
        </div>
      ))}
    </div>
  )
}