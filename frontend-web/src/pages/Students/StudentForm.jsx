import { useState } from 'react'

export default function StudentForm({ onAdd }) {
  const [name, setName] = useState('')
  const [school, setSchool] = useState('')
  const [className, setClassName] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name || !school) return alert('Please fill name and school')
    onAdd({ name, school, className, status: 'Paid' })
    setName(''); setSchool(''); setClassName('')
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Student Name" style={{ flex: 1, minWidth: '180px' }} />
      <input value={school} onChange={(e) => setSchool(e.target.value)} placeholder="School" style={{ flex: 1, minWidth: '180px' }} />
      <input value={className} onChange={(e) => setClassName(e.target.value)} placeholder="Class e.g SS2" style={{ flex: 1, minWidth: '140px' }} />
      <button type="submit" style={{ width: 'auto', padding: '12px 20px' }}>+ Add Student</button>
    </form>
  )
}