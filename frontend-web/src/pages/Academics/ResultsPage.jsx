import Sidebar from '../../components/Sidebar/Sidebar.jsx'
import DataTable from '../../components/Table/DataTable.jsx'

export default function ResultsPage() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <h1>Results</h1>
        <p style={{ color: '#64748b', marginBottom: '16px' }}>Results after exams are marked</p>
        <DataTable
          columns={['Student', 'Subject', 'Score', 'Grade']}
          rows={[
            { student: 'Chiamaka Okonkwo', subject: 'Mathematics', score: '92', grade: 'A' },
            { student: 'Musa Abdullahi', subject: 'English', score: '78', grade: 'B' },
            { student: 'Fatima Bello', subject: 'Science', score: '85', grade: 'A' },
          ]}
        />
      </div>
    </div>
  )
}