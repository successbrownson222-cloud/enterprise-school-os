import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
  e.preventDefault()
  setError('')
  setLoading(true)
  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    if (data.error) return setError(data.error)
    localStorage.setItem('edumanage_token', data.token)
    navigate('/dashboard')
  } catch (err) {
    setError('Backend is not alive yet - Gateway on Render is not deployed. Try again after we deploy Render.')
  } finally {
    setLoading(false)
  }
}

  return (
    <form onSubmit={handleSubmit}>
      {error && <p style={{color: 'red', marginTop: 10}}>{error}</p>}
{loading && <p>Connecting to server...</p>}
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" />
      <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
      <button type="submit">Login</button>
      <p style={{ textAlign: 'center', fontSize: '14px' }}>No account? <Link to="/signup" style={{ color: '#2563eb', fontWeight: 600 }}>Create School Account</Link></p>
      <p style={{ textAlign: 'center', fontSize: '12px', color: '#64748b' }}>Demo: use any email + 6+ char password</p>
    </form>
  )
}