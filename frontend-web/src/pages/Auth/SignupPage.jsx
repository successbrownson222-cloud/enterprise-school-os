import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function SignupPage() {
  const [school, setSchool] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`${API}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ school, name, email, password }),
      })
      const data = await res.json()
      if (data.error) return setError(data.error)
      localStorage.setItem('edumanage_token', data.token)
      navigate('/dashboard')
    } catch {
      setError('Backend is not alive yet - Gateway on Render is not deployed. Use Demo Login on Login page.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f2f5', padding: 20 }}>
      <div style={{ background: 'white', padding: 30, borderRadius: 12, width: '100%', maxWidth: 400 }}>
        <h1> Create Your School 🎓</h1>
        <p style={{ color: '#666', marginBottom: 20 }}>Start your free School OS</p>
        <form onSubmit={handleSubmit}>
          <input placeholder="School Name" value={school} onChange={e => setSchool(e.target.value)} required style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: '1px solid #ddd' }} />
          <input placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} required style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: '1px solid #ddd' }} />
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: '1px solid #ddd' }} />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: '1px solid #ddd' }} />
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button style={{ width: '100%', padding: 12, background: '#4F46E5', color: 'white', border: 'none', borderRadius: 8, fontWeight: 'bold' }}>{loading ? 'Creating...' : 'Create Account'}</button>
        </form>
        <p style={{ marginTop: 15, textAlign: 'center' }}>Already have account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}