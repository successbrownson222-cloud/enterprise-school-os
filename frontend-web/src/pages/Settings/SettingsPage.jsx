import { useState } from 'react'
import Sidebar from '../../components/Sidebar/Sidebar.jsx'

export default function SettingsPage() {
  const [school, setSchool] = useState(localStorage.getItem('edumanage_school') || 'Success High School, Lagos')
  const [email, setEmail] = useState(localStorage.getItem('edumanage_user') || '')
  const [notif, setNotif] = useState(true)
  const [saved, setSaved] = useState('')

  function save(e) {
    e.preventDefault()
    localStorage.setItem('edumanage_school', school)
    localStorage.setItem('edumanage_user', email)
    setSaved('✅ Settings saved!')
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <h1>Settings</h1>
        <form onSubmit={save} className="chart-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '500px' }}>
          <label>School Name<input value={school} onChange={(e) => setSchool(e.target.value)} /></label>
          <label>Admin Email<input value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input type="checkbox" checked={notif} onChange={(e) => setNotif(e.target.checked)} style={{ width: 'auto' }} />
            Email notifications for fee payments
          </label>
          <label>School Plan
            <select style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
              <option>Pro Plan - v2.4.1</option><option>Basic Plan</option><option>Enterprise Plan</option>
            </select>
          </label>
          <button type="submit">Save Settings</button>
          {saved && <p style={{ color: '#16a34a' }}>{saved}</p>}
        </form>
      </div>
    </div>
  )
}