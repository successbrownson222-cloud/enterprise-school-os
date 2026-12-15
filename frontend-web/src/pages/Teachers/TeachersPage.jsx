import { Link } from 'react-router-dom'

export default function TeachersPage() {
  const teachers = [
    { name: 'Mrs. Adaeze Okafor', subject: 'Mathematics', classes: 'SS1 - SS3', status: 'Active' },
    { name: 'Mr. Chinedu Eze', subject: 'English', classes: 'JSS1 - JSS3', status: 'Active' },
    { name: 'Ms. Fatima Bello', subject: 'Science', classes: 'Primary 4 - 6', status: 'Active' },
    { name: 'Mr. Tunde Bakare', subject: 'ICT', classes: 'SS1 - SS2', status: 'On Leave' },
  ]
  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: '0 auto' }}>
      <Link to="/dashboard" style={{ color: '#4F46E5' }}>← Back to Dashboard</Link>
      <h1 style={{ fontSize: 26, margin: '12px 0 4px' }}>Teachers</h1>
      <p style={{ color: '#666', marginBottom: 20 }}>All teachers, subjects and classes they handle.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 20 }}>
        <div style={{ background: 'white', padding: 16, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}><div style={{ color: '#666', fontSize: 13 }}>Total Teachers</div><div style={{ fontSize: 24, fontWeight: 'bold' }}>4</div></div>
        <div style={{ background: 'white', padding: 16, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}><div style={{ color: '#666', fontSize: 13 }}>Active</div><div style={{ fontSize: 24, fontWeight: 'bold' }}>3</div></div>
        <div style={{ background: 'white', padding: 16, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}><div style={{ color: '#666', fontSize: 13 }}>Subjects</div><div style={{ fontSize: 24, fontWeight: 'bold' }}>4</div></div>
      </div>
      <div style={{ background: 'white', borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        {teachers.map((t, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 16px', borderBottom: i < teachers.length - 1 ? '1px solid #eee' : 'none' }}>
            <div><div style={{ fontWeight: 'bold' }}>{t.name}</div><div style={{ color: '#666', fontSize: 13 }}>{t.subject} • {t.classes}</div></div>
            <span style={{ background: t.status === 'Active' ? '#DCFCE7' : '#FEF3C7', color: t.status === 'Active' ? '#166534' : '#92400E', padding: '4px 10px', borderRadius: 20, fontSize: 12, height: 'fit-content' }}>{t.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
} 