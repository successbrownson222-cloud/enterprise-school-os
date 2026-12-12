const router = require('express').Router()
const auth = require('../middleware/auth.middleware')
router.get('/', auth, (req, res) => {
  res.json([
    { id: 1, text: 'Chiamaka paid ₦250,000 - Fees', time: '10 mins ago' },
    { id: 2, text: 'Exam results published - SS2', time: '2 hours ago' },
  ])
})
module.exports = router