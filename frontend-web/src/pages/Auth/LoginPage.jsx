import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function LoginPage() {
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
      const res = await fetch(`${API}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (data.error) return setError(data.error)
      localStorage.setItem('edumanage_token', data.token)
      localStorage.setItem('edumanage_user', email)
      navigate('/dashboard')
    } catch {
      setError('Backend is not alive yet - Gateway on Render is not deployed. Use Demo Login below to see Dashboard.')
    } finally {
      setLoading(false)
    }
  }

  function demoLogin() {
    localStorage.setItem('edumanage_token', 'demo-token')
    localStorage.setItem('edumanage_user', 'demo@school.com')
    navigate('/dashboard')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f2f5', padding: 20 }}>
      <div style={{ background: 'white', padding: 30, borderRadius: 12, width: '100%', maxWidth: 400, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <h1 style={{ fontSize: 26, marginBottom: 5 }}>School OS 🎓</h1>
        <p style={{ color: '#666', marginBottom: 20 }}>Welcome back, login to continue</p>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: '1px solid #ddd' }} />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: '1px solid #ddd' }} />
          {error && <p style={{ color: 'red', fontSize: 14 }}>{error}</p>}
          <button type="submit" disabled={loading} style={{ width: '100%', padding: 12, background: '#4F46E5', color: 'white', border: 'none', borderRadius: 8, fontWeight: 'bold' }}>
            {loading ? 'Connecting...' : 'Login'}
          </button>
        </form>
        <button onClick={demoLogin} style={{ width: '100%', padding: 12, marginTop: 10, background: '#10B981', color: 'white', border: 'none', borderRadius: 8, fontWeight: 'bold' }}>
          Enter Dashboard (Demo - No Backend)
        </button>
        <p style={{ marginTop: 15, textAlign: 'center' }}>No account? <Link to="/signup">Sign up</Link></p>
      </div>
    </div>
  )
}