export default function StudentForm() {
  return (
    <form className="student-form">
      <input placeholder="Full Name" />
      <input placeholder="School" />
      <input placeholder="Class" />
      <button type="submit">Add Student</button>
    </form>
  )
}