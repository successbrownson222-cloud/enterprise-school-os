import { useState } from 'react'
import Sidebar from '../../components/Sidebar/Sidebar.jsx'

const rooms = [
  { room: 'Block A - Room 101', type: 'Boys • 4 Beds', occupied: 4, capacity: 4, status: 'Full' },
  { room: 'Block A - Room 102', type: 'Boys • 4 Beds', occupied: 2, capacity: 4, status: 'Available' },
  { room: 'Block B - Room 201', type: 'Girls • 4 Beds', occupied: 3, capacity: 4, status: 'Available' },
  { room: 'Block B - Room 202', type: 'Girls • 2 Beds', occupied: 2, capacity: 2, status: 'Full' },
]

export default function HostelPage() {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? rooms : rooms.filter((r) => r.status === filter)
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <h1>Hostel</h1>
        <p style={{ marginBottom: '16px' }}>Total Beds: <b>120</b> | Occupied: <b>98</b> | Available: <b>22</b></p>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          {['All', 'Available', 'Full'].map((f) => (
            <button key={f} onClick={() => setFilter(f)} style={{ width: 'auto', padding: '8px 16px', background: filter === f ? '#2563eb' : '#e2e8f0', color: filter === f ? 'white' : '#0f172a' }}>{f}</button>
          ))}
        </div>
        {shown.map((r, i) => (
          <div key={i} className="chart-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><h3>{r.room}</h3><p style={{ color: '#64748b' }}>{r.type} • {r.occupied}/{r.capacity} occupied</p></div>
            <span className={r.status === 'Full' ? 'badge-outstanding' : 'badge-paid'}>{r.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}