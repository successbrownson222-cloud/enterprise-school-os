import { useState } from 'react'
import Sidebar from '../../components/Sidebar/Sidebar.jsx'

const faqs = [
  { q: 'How do I add a new student?', a: 'Go to Students → Add Student, fill name, school and class.' },
  { q: 'How do I publish results?', a: 'Go to Academics → Results. Results appear after exams are marked.' },
  { q: 'How do I collect fees?', a: 'Go to Fees, filter by Outstanding, and mark as Paid after payment.' },
]

export default function SupportPage() {
  const [msg, setMsg] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <h1>Support</h1>
        <p style={{ color: '#64748b', marginBottom: '16px' }}>We're here to help — Brownson Success, Administrator</p>
        <div className="chart-card">
          <h3>❓ Frequently Asked Questions</h3>
          {faqs.map((f, i) => (
            <div key={i} style={{ padding: '12px 0', borderBottom: '1px solid #f1f5f9' }}>
              <b>{f.q}</b><p style={{ color: '#64748b' }}>{f.a}</p>
            </div>
          ))}
        </div>
        <form className="chart-card" onSubmit={(e) => { e.preventDefault(); if (!msg) return alert('Write your message'); setSent(true) }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3>💬 Contact Support</h3>
          <input value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Describe your issue..." />
          <button type="submit">Send Message</button>
          {sent && <p style={{ color: '#16a34a' }}>✅ Message sent! We will reply within 24 hours.</p>}
          <p style={{ fontSize: '13px', color: '#64748b' }}>Email: support@edumanage.ng • WhatsApp: +234 800 000 0000</p>
        </form>
      </div>
    </div>
  )
}