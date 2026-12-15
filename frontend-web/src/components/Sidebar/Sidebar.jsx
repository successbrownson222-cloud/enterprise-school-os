import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>🎓 EduManage</h2>
      <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '20px' }}>SCHOOL MANAGEMENT</p>
      <NavLink to="/dashboard">🏠 Dashboard</NavLink>
      <NavLink to="/students">👥 Students</NavLink>
      <NavLink to="/academics">📖 Academics</NavLink>
      <NavLink to="/finance">💰 Fees</NavLink>
      <NavLink to="/staff">👨‍🏫 Staff</NavLink>
      <NavLink to="/academics/timetable">🗓️ Timetable</NavLink>
      <NavLink to="/hostel">🏠 Hostel</NavLink>
      <NavLink to="/library">📚 Library</NavLink>
     <NavLink to="/teachers">👩‍🏫 Teachers</NavLink>
      <NavLink to="/parents">👨‍👩‍👧 Parents</NavLink>
      <div style={{ marginTop: '40px', borderTop: '1px solid #334155', paddingTop: '16px' }}>
        <NavLink to="/settings">⚙️ Settings</NavLink>
        <NavLink to="/support">💬 Support</NavLink>
      </div>
      <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '20px' }}>v2.4.1 • Pro Plan</p>
    </div>
  )
}