import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function SignupPage() {
  const [schoolName, setSchoolName] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  // FIX: Same Gateway URL as Login. Vercel env var wins, fallback is Gateway on Render.
  const API = import.meta.env.VITE_API_URL || 'https://enterprise-school-os-gateway.onrender.com'

  function saveLocallyAndGo(user) {
    // Save for Login fallback - SAME keys Login checks
    const users = JSON.parse(localStorage.getItem('schoolos_users') || '[]')
    const cleanEmail = user.email.toLowerCase()
    const filtered = users.filter(u => u.email.toLowerCase() !== cleanEmail)
    filtered.push({ ...user, email: cleanEmail, password })
    localStorage.setItem('schoolos_users', JSON.stringify(filtered))
    localStorage.setItem('edumanage_users', JSON.stringify(filtered))
    localStorage.setItem('edumanage_token', 'local-token')
    localStorage.setItem('schoolos_user', JSON.stringify(user))
    localStorage.setItem('edumanage_user', JSON.stringify(user))
    navigate('/dashboard')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const cleanEmail = email.trim().toLowerCase()
    const user = { email: cleanEmail, name: name.trim(), schoolName: schoolName.trim(), role: 'admin' }

    // 1) Try real backend first
    try {
      const res = await fetch(`${API}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ schoolName: user.schoolName, name: user.name, email: cleanEmail, password, role: 'admin' }),
      })
      const data = await res.json().catch(() => ({}))
      if (!data.error && (data.token || data.user || data.success)) {
        const finalUser = data.user || user
        localStorage.setItem('edumanage_token', data.token || 'local-token')
        localStorage.setItem('schoolos_user', JSON.stringify(finalUser))
        localStorage.setItem('edumanage_user', JSON.stringify(finalUser))
        // Also save locally so you can login again even if backend sleeps
        saveLocallyAndGo(finalUser)
        return
      }
      if (data.error) setError(data.error)
    } catch {
      // Backend down / wrong URL - fall through to local save below
    }

    // 2) Fallback: save on this device so Login will find you next time
    saveLocallyAndGo(user)
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f2f5', padding: 20 }}>
      <div style={{ background: 'white', padding: 30, borderRadius: 12, width: '100%', maxWidth: 400, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <h1 style={{ fontSize: 26, marginBottom: 5 }}>Create Your School 🎓</h1>
        <p style={{ color: '#666', marginBottom: 20 }}>Start your free School OS</p>
        <form onSubmit={handleSubmit}>
          <input placeholder="School Name" value={schoolName} onChange={e => setSchoolName(e.target.value)} required style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: '1px solid #ddd' }} />
          <input placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} required style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: '1px solid #ddd' }} />
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: '1px solid #ddd' }} />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: '1px solid #ddd' }} />
          {error && <p style={{ color: 'red', fontSize: 14 }}>{error}</p>}
          <button type="submit" disabled={loading} style={{ width: '100%', padding: 12, background: '#4F46E5', color: 'white', border: 'none', borderRadius: 8, fontWeight: 'bold' }}>
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>
        <p style={{ marginTop: 15, textAlign: 'center' }}>Already have account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}