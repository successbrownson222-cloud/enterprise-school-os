const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const users = [] // Temporary - will move to PostgreSQL via Java later

exports.signup = async (req, res) => {
  const { school, name, email, password } = req.body
  if (!school || !email || !password) return res.status(400).json({ error: 'Missing fields' })
  if (users.find(u => u.email === email)) return res.status(400).json({ error: 'User exists' })
  const hash = await bcrypt.hash(password, 10)
  const user = { id: Date.now(), school, name, email, password: hash }
  users.push(user)
  const token = jwt.sign({ id: user.id, email }, process.env.JWT_SECRET || 'change_this_secret_123')
  res.json({ token, user: { school, name, email } })
}

exports.login = async (req, res) => {
  const { email, password } = req.body
  const user = users.find(u => u.email === email)
  if (!user) return res.status(400).json({ error: 'User not found' })
  const ok = await bcrypt.compare(password, user.password)
  if (!ok) return res.status(400).json({ error: 'Wrong password' })
  const token = jwt.sign({ id: user.id, email }, process.env.JWT_SECRET || 'change_this_secret_123')
  res.json({ token, user: { school: user.school, name: user.name, email } })
}