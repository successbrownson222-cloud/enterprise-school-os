export default function FeeChart() {
  const data = [
    { month: 'Sep', amount: 82 },
    { month: 'Oct', amount: 91 },
    { month: 'Nov', amount: 76 },
    { month: 'Dec', amount: 95 },
  ]
  return (
    <div className="chart-card">
      <h3>💰 Fee Collection (%)</h3>
      {data.map((d) => (
        <div className="bar-row" key={d.month}>
          <span>{d.month}</span>
          <div className="bar" style={{ width: `${d.amount}%` }}>{d.amount}%</div>
        </div>
      ))}
      <p>Collected: ₦45,200,000 / ₦58,000,000</p>
    </div>
  )
}