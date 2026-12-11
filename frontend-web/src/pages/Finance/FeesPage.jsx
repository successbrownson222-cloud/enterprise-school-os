import InvoiceCard from './InvoiceCard.jsx'

export default function FeesPage() {
  return (
    <div>
      <h1>Fees</h1>
      <p>Collected: ₦45,200,000 | Outstanding: ₦12,800,000</p>
      <InvoiceCard student="Chiamaka Okonkwo" amount="₦250,000" status="Paid" />
      <InvoiceCard student="Bright Future University" amount="₦120,000" status="Outstanding" />
    </div>
  )
}