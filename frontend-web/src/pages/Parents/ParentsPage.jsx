import { Link } from 'react-router-dom'

export default function ParentsPage() {
  const parents = [
    { name: 'Mr. Brownson O.', child: 'Success Brownson - SS2', phone: '+234 800 000 0000', status: 'Active' },
    { name: 'Mrs. Ngozi A.', child: 'Chiamaka A. - JSS2', phone: '+234 800 000 0001', status: 'Active' },
    { name: 'Mr. Musa K.', child: 'Aisha K. - Primary 5', phone: '+234 800 000 0002', status: 'Active' },
    { name: 'Mrs. Funke O.', child: 'Tobi O. - SS1', phone: '+234 800 000 0003', status: 'Inactive' },
  ]
  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: '0 auto' }}>
      <Link to="/dashboard" style={{ color: '#4F46E5' }}>← Back to Dashboard</Link>
      <h1 style={{ fontSize: 26, margin: '12px 0 4px' }}>Parents</h1>
      <p style={{ color: '#666', marginBottom: 20 }}>Parents / guardians linked to students.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 20 }}>
        <div style={{ background: 'white', padding: 16, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}><div style={{ color: '#666', fontSize: 13 }}>Total Parents</div><div style={{ fontSize: 24, fontWeight: 'bold' }}>4</div></div>
        <div style={{ background: 'white', padding: 16, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}><div style={{ color: '#666', fontSize: 13 }}>Active</div><div style={{ fontSize: 24, fontWeight: 'bold' }}>3</div></div>
        <div style={{ background: 'white', padding: 16, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}><div style={{ color: '#666', fontSize: 13 }}>Linked Students</div><div style={{ fontSize: 24, fontWeight: 'bold' }}>4</div></div>
      </div>
      <div style={{ background: 'white', borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        {parents.map((p, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 16px', borderBottom: i < parents.length - 1 ? '1px solid #eee' : 'none' }}>
            <div><div style={{ fontWeight: 'bold' }}>{p.name}</div><div style={{ color: '#666', fontSize: 13 }}>{p.child} • {p.phone}</div></div>
            <span style={{ background: p.status === 'Active' ? '#DCFCE7' : '#FEE2E2', color: p.status === 'Active' ? '#166534' : '#991B1B', padding: '4px 10px', borderRadius: 20, fontSize: 12, height: 'fit-content' }}>{p.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}