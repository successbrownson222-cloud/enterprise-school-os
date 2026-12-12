import { useState } from 'react'
import Sidebar from '../../components/Sidebar/Sidebar.jsx'
import StudentCard from './StudentCard.jsx'
import StudentForm from './StudentForm.jsx'

const initialStudents = [
  { name: 'Chiamaka Okonkwo', school: 'Success High School, Lagos', className: 'SS2', status: 'Paid' },
  { name: 'Musa Abdullahi', school: 'Graceland Nursery & Primary, Abuja', className: 'Primary 5', status: 'Outstanding' },
  { name: 'Fatima Bello', school: 'Bright Future University', className: 'Year 2', status: 'Paid' },
  { name: 'Emeka Nwosu', school: 'Success High School, Lagos', className: 'SS1', status: 'Paid' },
]

export default function StudentsPage() {
  const [students, setStudents] = useState(initialStudents)
  const [search, setSearch] = useState('')

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.school.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <h1>Students ({filtered.length})</h1>
        <p style={{ color: '#64748b', marginBottom: '16px' }}>Manage all students from Kindergarten to University</p>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search by name or school..."
          style={{ marginBottom: '16px', background: 'white' }}
        />
        <StudentForm onAdd={(s) => setStudents([s, ...students])} />
        {filtered.map((s, i) => <StudentCard key={i} student={s} />)}
        {filtered.length === 0 && <p>No student found for "{search}"</p>}
      </div>
    </div>
  )
}