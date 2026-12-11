import StudentCard from './StudentCard.jsx'
import StudentForm from './StudentForm.jsx'

export default function StudentsPage() {
  return (
    <div>
      <h1>Students</h1>
      <StudentForm />
      <StudentCard name="Chiamaka Okonkwo" school="Success High School, Lagos" className="SS2" />
      <StudentCard name="Musa Abdullahi" school="Graceland Nursery & Primary, Abuja" className="Primary 5" />
    </div>
  )
}