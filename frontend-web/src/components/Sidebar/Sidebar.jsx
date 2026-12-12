import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>🎓 EduManage</h2>
      <NavLink to="/dashboard">📊 Dashboard</NavLink>
      <NavLink to="/students">👥 Students</NavLink>
      <NavLink to="/academics/exams">📝 Exams</NavLink>
      <NavLink to="/academics/results">🏆 Results</NavLink>
      <NavLink to="/academics/timetable">🗓️ Timetable</NavLink>
      <NavLink to="/finance">💰 Fees</NavLink>
      <NavLink to="/login">🚪 Logout</NavLink>
    </div>
  )
}