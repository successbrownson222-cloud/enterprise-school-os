require('dotenv').config()
const express = require('express')
const cors = require('cors')
const http = require('http')
const { Server } = require('socket.io')

const authRoutes = require('./routes/auth.routes')
const notifRoutes = require('./routes/notifications.routes')
const { initChat } = require('./socket/chat.socket')

const app = express()
app.use(cors())
app.use(express.json())

const JAVA = process.env.JAVA_API_URL || 'http://localhost:8080'
const PYTHON = process.env.PYTHON_API_URL || 'http://localhost:8000'

// Helper to forward to Java / Python
async function forward(res, url, options = {}) {
  try {
    const r = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options })
    const data = await r.json().catch(() => ({}))
    res.status(r.status).json(data)
  } catch (e) {
    res.status(502).json({ error: `Service down: ${url} - ${e.message}` })
  }
}

app.get('/', (req, res) => res.json({ message: 'School OS Gateway Running 🚀', java: JAVA, python: PYTHON }))
app.use('/api/auth', authRoutes)
app.use('/api/notifications', notifRoutes)

// ---- JAVA CORE ----
app.get('/api/students', (req, res) => forward(res, `${JAVA}/api/students?search=${req.query.search || ''}`))
app.post('/api/students', (req, res) => forward(res, `${JAVA}/api/students`, { method: 'POST', body: JSON.stringify(req.body) }))
app.delete('/api/students/:id', (req, res) => forward(res, `${JAVA}/api/students/${req.params.id}`, { method: 'DELETE' }))

app.get('/api/exams', (req, res) => forward(res, `${JAVA}/api/exams`))
app.post('/api/exams', (req, res) => forward(res, `${JAVA}/api/exams`, { method: 'POST', body: JSON.stringify(req.body) }))

app.get('/api/fees', (req, res) => forward(res, `${JAVA}/api/fees?status=${req.query.status || ''}`))
app.post('/api/fees', (req, res) => forward(res, `${JAVA}/api/fees`, { method: 'POST', body: JSON.stringify(req.body) }))

// ---- PYTHON AI ----
app.get('/api/stats/dashboard', (req, res) => forward(res, `${PYTHON}/api/stats/dashboard`))
app.get('/api/stats/fees-by-month', (req, res) => forward(res, `${PYTHON}/api/stats/fees-by-month`))
app.get('/api/predict/at-risk', (req, res) => forward(res, `${PYTHON}/api/predict/at-risk`))
app.post('/api/predict/performance', (req, res) => forward(res, `${PYTHON}/api/predict/performance`, { method: 'POST', body: JSON.stringify(req.body) }))

const server = http.createServer(app)
const io = new Server(server, { cors: { origin: '*' } })
initChat(io)

const PORT = process.env.NODE_PORT || 5000
server.listen(PORT, () => console.log(`🚀 Gateway on http://localhost:${PORT} -> Java ${JAVA} | Python ${PYTHON}`))