import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function SignupForm() {
  const [school, setSchool] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (!school || !name || !email || password.length < 6) return alert('Please fill all fields. Password min 6 chars.')
    localStorage.setItem('edumanage_user', email)
    localStorage.setItem('edumanage_school', school)
    alert(`Welcome ${school}! Account created.`)
    navigate('/dashboard')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={school} onChange={(e) => setSchool(e.target.value)} placeholder="School Name" />
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" />
      <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
      <button type="submit">Create School Account</button>
      <p style={{ textAlign: 'center', fontSize: '14px' }}>Already have account? <Link to="/login" style={{ color: '#2563eb', fontWeight: 600 }}>Login</Link></p>
    </form>
  )
}