import { Link } from 'react-router-dom'
import Sidebar from '../../components/Sidebar/Sidebar.jsx'

export default function AcademicsPage() {
  const items = [
    { title: '📝 Exams', desc: 'Create & manage exams', to: '/academics/exams' },
    { title: '🏆 Results', desc: 'Publish & view results', to: '/academics/results' },
    { title: '🗓️ Timetable', desc: 'Class schedules Mon - Fri', to: '/academics/timetable' },
  ]
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <h1>Academics</h1>
        <p style={{ color: '#64748b', marginBottom: '16px' }}>All academic work in one place</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {items.map((it) => (
            <Link key={it.to} to={it.to} className="chart-card">
              <h3>{it.title}</h3><p style={{ color: '#64748b' }}>{it.desc}</p>
              <p style={{ color: '#2563eb', marginTop: '10px', fontWeight: 600 }}>Open →</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}