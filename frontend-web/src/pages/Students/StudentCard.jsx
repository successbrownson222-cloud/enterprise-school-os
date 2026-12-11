export default function StudentCard({ name, school, className }) {
  return (
    <div className="student-card">
      <h3>{name}</h3>
      <p>{school}</p>
      <p>{className}</p>
    </div>
  )
}