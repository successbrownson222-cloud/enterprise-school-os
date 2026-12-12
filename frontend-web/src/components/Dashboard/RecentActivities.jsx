const activities = [
  { icon: '✅', text: 'Chiamaka Okonkwo paid ₦250,000 - School Fees', time: '10 mins ago' },
  { icon: '🎓', text: 'New student enrolled - Success High School, Lagos', time: '1 hour ago' },
  { icon: '📝', text: 'Exam results published - SS2', time: '2 hours ago' },
  { icon: '⚠️', text: 'Musa Abdullahi - Fee payment overdue', time: '3 hours ago' },
  { icon: '🗓️', text: 'Timetable updated - Primary 5', time: '5 hours ago' },
]

export default function RecentActivities() {
  return (
    <div className="chart-card">
      <h3>🔔 Recent Activities</h3>
      {activities.map((a, i) => (
        <div key={i} style={{ display: 'flex', gap: '10px', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
          <span>{a.icon}</span>
          <div>
            <p>{a.text}</p>
            <small style={{ color: '#64748b' }}>{a.time}</small>
          </div>
        </div>
      ))}
    </div>
  )
}