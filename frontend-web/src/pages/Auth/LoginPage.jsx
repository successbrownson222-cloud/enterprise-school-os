import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  // FIX: Use Gateway on Render, NOT localhost. Set VITE_API_URL in Vercel to your Gateway URL.
  const API = import.meta.env.VITE_API_URL || 'https://enterprise-school-os-gateway.onrender.com'

  function saveAndGo(user, token) {
    localStorage.setItem('edumanage_token', token || 'local-token')
    localStorage.setItem('edumanage_user', JSON.stringify(user))
    // Also keep new key for App.jsx RoleRedirect
    localStorage.setItem('schoolos_user', JSON.stringify(user))
    navigate('/dashboard')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const cleanEmail = email.trim().toLowerCase()

    // 1) Try real backend (Gateway -> Java/Python)
    try {
      const res = await fetch(`${API}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password }),
      })
      const data = await res.json().catch(() => ({}))
      if (!data.error && data.token) {
        const user = data.user || { email: cleanEmail, name: cleanEmail.split('@')[0], role: data.role || 'admin' }
        saveAndGo(user, data.token)
        return
      }
      // If backend says error, don't stop yet - try local fallback below
      if (data.error) setError(data.error)
    } catch {
      // Backend down / wrong URL - fall through to local accounts
    }

    // 2) Fallback: accounts created via Signup on this device
    try {
      const users = JSON.parse(localStorage.getItem('schoolos_users') || localStorage.getItem('edumanage_users') || '[]')
      const found = users.find(u => (u.email || '').toLowerCase() === cleanEmail && u.password === password)
      if (found) {
        saveAndGo({ email: found.email, name: found.name, role: found.role || 'admin', schoolName: found.schoolName }, 'local-token')
        return
      }
    } catch {}

    setError('User not found. Please Sign up first, or check email / password.')
    setLoading(false)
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
        <p style={{ marginTop: 15, textAlign: 'center' }}>No account? <Link to="/signup">Sign up</Link></p>
      </div>
    </div>
  )
} 