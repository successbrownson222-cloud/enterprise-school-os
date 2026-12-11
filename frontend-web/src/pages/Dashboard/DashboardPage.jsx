import StatCard from '../../components/StatCard/StatCard.jsx'

export default function DashboardPage() {
  return (
    <div>
      <h1>Welcome back, Brownson Success</h1>
      <p>Friday, 11 Dec 2026</p>
      <StatCard title="Fees Collected" value="₦45,200,000" subtitle="This term" color="#22C55E" />
      <StatCard title="Outstanding" value="₦12,800,000" subtitle="To collect" color="#F59E0B" />
      <StatCard title="Students" value="4,510" subtitle="Total enrolled" color="#3B82F6" />
      <StatCard title="Attendance Today" value="92%" subtitle="Present today" color="#8B5CF6" />
    </div>
  )
}