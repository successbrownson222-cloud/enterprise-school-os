import Sidebar from '../../components/Sidebar/Sidebar.jsx'
import StatCard from '../../components/StatCard/StatCard.jsx'
import FeeChart from '../../components/Charts/FeeChart.jsx'
import AttendanceChart from '../../components/Charts/AttendanceChart.jsx'
import PerformanceChart from '../../components/Charts/PerformanceChart.jsx'
import StudentsByLevel from '../../components/Dashboard/StudentsByLevel.jsx'
import RecentActivities from '../../components/Dashboard/RecentActivities.jsx'
import DataTable from '../../components/Table/DataTable.jsx'

export default function DashboardPage() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <h1>Welcome back, Brownson Success</h1>
        <p style={{ color: '#64748b' }}>Friday, 11 Dec 2026 • Admin Dashboard</p>

        <div className="stats-row">
          <StatCard title="Total Students" value="12,350" change="↑ +245 this month" />
          <StatCard title="Revenue" value="₦45.2M" change="↑ +12% vs last term" />
          <StatCard title="Attendance" value="92%" change="↑ +2% this week" />
          <StatCard title="Schools" value="156" change="↑ +4 new schools" />
        </div>

        <FeeChart />
        <StudentsByLevel />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <AttendanceChart />
          <PerformanceChart />
        </div>
        <RecentActivities />

        <h3 style={{ margin: '16px 0 10px' }}>Recent Students</h3>
        <DataTable
          columns={['Name', 'School', 'Class', 'Status']}
          rows={[
            { name: 'Chiamaka Okonkwo', school: 'Success High School, Lagos', className: 'SS2', status: 'Active' },
            { name: 'Musa Abdullahi', school: 'Graceland Nursery & Primary, Abuja', className: 'Primary 5', status: 'Active' },
            { name: 'Fatima Bello', school: 'Bright Future University', className: 'Year 2', status: 'Active' },
          ]}
        />
      </div>
    </div>
  )
}