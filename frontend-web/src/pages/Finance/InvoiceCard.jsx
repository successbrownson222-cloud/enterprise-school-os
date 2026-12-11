export default function InvoiceCard({ student, amount, status }) {
  return (
    <div className="invoice-card">
      <h3>{student}</h3>
      <p>Amount: {amount}</p>
      <p>Status: {status}</p>
    </div>
  )
}