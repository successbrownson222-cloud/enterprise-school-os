import Sidebar from '../../components/Sidebar/Sidebar.jsx'
import DataTable from '../../components/Table/DataTable.jsx'

export default function TimetablePage() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <h1>Timetable</h1>
        <p style={{ color: '#64748b', marginBottom: '16px' }}>Mon - Fri: 8:00 AM to 2:00 PM</p>
        <DataTable
          columns={['Day', '8:00 AM', '10:00 AM', '12:00 PM']}
          rows={[
            { day: 'Monday', a: 'Maths', b: 'English', c: 'Science' },
            { day: 'Tuesday', a: 'English', b: 'Maths', c: 'ICT' },
            { day: 'Wednesday', a: 'Science', b: 'Social Studies', c: 'Maths' },
            { day: 'Thursday', a: 'ICT', b: 'English', c: 'Arts' },
            { day: 'Friday', a: 'Maths', b: 'Sports', c: 'Revision' },
          ]}
        />
      </div>
    </div>
  )
}