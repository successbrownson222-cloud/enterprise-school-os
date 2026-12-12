import { useState } from 'react'
import Sidebar from '../../components/Sidebar/Sidebar.jsx'

const initialBooks = [
  { title: 'New General Mathematics', author: 'M.F. Macrae', category: 'Mathematics', available: 12, total: 20 },
  { title: 'Oxford English Dictionary', author: 'Oxford Press', category: 'English', available: 5, total: 10 },
  { title: 'Essential Biology', author: 'M.C. Michael', category: 'Science', available: 8, total: 15 },
  { title: 'Things Fall Apart', author: 'Chinua Achebe', category: 'Literature', available: 3, total: 8 },
]

export default function LibraryPage() {
  const [books, setBooks] = useState(initialBooks)
  const [search, setSearch] = useState('')

  const filtered = books.filter((b) => b.title.toLowerCase().includes(search.toLowerCase()))

  function borrow(i) {
    const copy = [...books]
    const idx = books.indexOf(filtered[i])
    if (copy[idx].available <= 0) return alert('No copy available')
    copy[idx].available -= 1
    setBooks(copy)
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <h1>Library</h1>
        <p style={{ color: '#64748b', marginBottom: '16px' }}>Books, borrowing & returns</p>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍 Search books..." style={{ marginBottom: '16px', background: 'white' }} />
        {filtered.map((b, i) => (
          <div key={i} className="chart-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><h3>📚 {b.title}</h3><p style={{ color: '#64748b' }}>{b.author} • {b.category}</p><p>Available: <b>{b.available}/{b.total}</b></p></div>
            <button onClick={() => borrow(i)} style={{ width: 'auto', padding: '8px 16px' }}>Borrow</button>
          </div>
        ))}
      </div>
    </div>
  )
}