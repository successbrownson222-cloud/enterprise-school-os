import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (!email.includes('@')) return setError('Please enter a valid email')
    if (password.length < 6) return setError('Password must be at least 6 characters')
    // Frontend demo login — backend will replace this later
    localStorage.setItem('edumanage_user', email)
    navigate('/dashboard')
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" />
      <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
      <button type="submit">Login</button>
      <p style={{ textAlign: 'center', fontSize: '14px' }}>No account? <Link to="/signup" style={{ color: '#2563eb', fontWeight: 600 }}>Create School Account</Link></p>
      <p style={{ textAlign: 'center', fontSize: '12px', color: '#64748b' }}>Demo: use any email + 6+ char password</p>
    </form>
  )
}