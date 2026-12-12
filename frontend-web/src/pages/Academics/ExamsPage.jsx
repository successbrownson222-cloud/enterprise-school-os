import Sidebar from '../../components/Sidebar/Sidebar.jsx'
import DataTable from '../../components/Table/DataTable.jsx'

export default function ExamsPage() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <h1>Exams</h1>
        <p style={{ color: '#64748b', marginBottom: '16px' }}>First Term Exams - All classes</p>
        <DataTable
          columns={['Subject', 'Class', 'Date', 'Status']}
          rows={[
            { subject: 'Mathematics', className: 'SS2', date: '15 Dec 2026', status: 'Scheduled' },
            { subject: 'English', className: 'SS1', date: '16 Dec 2026', status: 'Scheduled' },
            { subject: 'Science', className: 'Primary 5', date: '17 Dec 2026', status: 'Scheduled' },
          ]}
        />
      </div>
    </div>
  )
}