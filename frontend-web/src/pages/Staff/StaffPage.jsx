import { useState } from 'react'
import Sidebar from '../../components/Sidebar/Sidebar.jsx'

const initial = [
  { name: 'Mrs. Adaeze Obi', role: 'Principal', subject: 'Administration', status: 'Active' },
  { name: 'Mr. Tunde Bakare', role: 'Teacher', subject: 'Mathematics', status: 'Active' },
  { name: 'Miss Funke Alabi', role: 'Teacher', subject: 'English', status: 'Active' },
  { name: 'Mr. Ibrahim Musa', role: 'Bursar', subject: 'Finance', status: 'On Leave' },
]

export default function StaffPage() {
  const [staff, setStaff] = useState(initial)
  const [search, setSearch] = useState('')
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')

  const filtered = staff.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))

  function addStaff(e) {
    e.preventDefault()
    if (!name) return alert('Enter staff name')
    setStaff([{ name, role: 'Teacher', subject: subject || 'General', status: 'Active' }, ...staff])
    setName(''); setSubject('')
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <h1>Staff ({filtered.length})</h1>
        <p style={{ color: '#64748b', marginBottom: '16px' }}>Teachers, Admin & Support Staff</p>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍 Search staff..." style={{ marginBottom: '16px', background: 'white' }} />
        <form onSubmit={addStaff} style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Staff Name" />
          <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject / Dept" />
          <button type="submit" style={{ width: 'auto', padding: '12px 20px' }}>+ Add Staff</button>
        </form>
        {filtered.map((s, i) => (
          <div key={i} className="chart-card" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div><h3>{s.name}</h3><p style={{ color: '#64748b' }}>{s.role} • {s.subject}</p></div>
            <span className={s.status === 'Active' ? 'badge-paid' : 'badge-outstanding'}>{s.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}