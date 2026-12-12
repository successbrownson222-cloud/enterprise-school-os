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
        <p>Friday, 11 Dec 2026</p>

        <div className="stats-row">
          <StatCard title="Total Students" value="12,350" />
          <StatCard title="Revenue" value="₦45.2M" />
          <StatCard title="Attendance" value="92%" />
          <StatCard title="Schools" value="156" />
        </div>

        <FeeChart />
        <AttendanceChart />
        <PerformanceChart />
        <StudentsByLevel />
        <RecentActivities />

        <h3>Recent Students</h3>
        <DataTable
          columns={['Name', 'School', 'Class']}
          rows={[
            { name: 'Chiamaka Okonkwo', school: 'Success High School, Lagos', className: 'SS2' },
            { name: 'Musa Abdullahi', school: 'Graceland Nursery & Primary, Abuja', className: 'Primary 5' },
          ]}
        />
      </div>
    </div>
  )
}