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

app.get('/', (req, res) => res.json({ message: 'School OS Gateway Running 🚀' }))
app.use('/api/auth', authRoutes)
app.use('/api/notifications', notifRoutes)

// Proxy placeholders - Java & Python will plug in here
app.get('/api/students', (req, res) => res.json({ message: 'Will forward to Java Core :8080' }))
app.get('/api/stats', (req, res) => res.json({ message: 'Will forward to Python AI :8000' }))

const server = http.createServer(app)
const io = new Server(server, { cors: { origin: '*' } })
initChat(io)

const PORT = process.env.NODE_PORT || 5000
server.listen(PORT, () => console.log(`🚀 Gateway on http://localhost:${PORT}`))