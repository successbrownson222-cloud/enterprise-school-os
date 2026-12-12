export default function InvoiceCard({ student, amount, status }) {
  return (
    <div className="chart-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div><h3>{student}</h3><p style={{ color: '#64748b' }}>Amount: {amount}</p></div>
      <span className={status === 'Paid' ? 'badge-paid' : 'badge-outstanding'}>{status}</span>
    </div>
  )
}