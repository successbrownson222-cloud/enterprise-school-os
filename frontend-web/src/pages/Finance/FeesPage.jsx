import { useState } from 'react'
import Sidebar from '../../components/Sidebar/Sidebar.jsx'
import InvoiceCard from './InvoiceCard.jsx'

const invoices = [
  { student: 'Chiamaka Okonkwo', amount: '₦250,000', status: 'Paid' },
  { student: 'Musa Abdullahi', amount: '₦120,000', status: 'Outstanding' },
  { student: 'Fatima Bello', amount: '₦300,000', status: 'Paid' },
  { student: 'Emeka Nwosu', amount: '₦180,000', status: 'Outstanding' },
]

export default function FeesPage() {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? invoices : invoices.filter((i) => i.status === filter)
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <h1>Fees</h1>
        <p style={{ marginBottom: '16px' }}>Collected: <b>₦45,200,000</b> | Outstanding: <b>₦12,800,000</b></p>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          {['All', 'Paid', 'Outstanding'].map((f) => (
            <button key={f} onClick={() => setFilter(f)} style={{ width: 'auto', padding: '8px 16px', background: filter === f ? '#2563eb' : '#e2e8f0', color: filter === f ? 'white' : '#0f172a' }}>{f}</button>
          ))}
        </div>
        {shown.map((inv, i) => <InvoiceCard key={i} {...inv} />)}
      </div>
    </div>
  )
}