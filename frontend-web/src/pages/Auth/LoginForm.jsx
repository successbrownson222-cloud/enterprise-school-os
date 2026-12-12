import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  // Inside LoginForm.jsx, replace handleSubmit with this:
async function handleSubmit(e) {
  e.preventDefault()
  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    if (data.error) return setError(data.error)
    localStorage.setItem('edumanage_token', data.token)
    localStorage.setItem('edumanage_user', data.user.email)
    navigate('/dashboard')
  } catch { setError('Gateway not running - start backend-node') }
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