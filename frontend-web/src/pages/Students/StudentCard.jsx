export default function StudentCard({ student }) {
  return (
    <div className="chart-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h3>{student.name}</h3>
        <p style={{ color: '#64748b' }}>{student.school} • {student.className}</p>
      </div>
      <span className={student.status === 'Paid' ? 'badge-paid' : 'badge-outstanding'}>{student.status}</span>
    </div>
  )
}