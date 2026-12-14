const express = require('express')
const { login, logout, profile, register } = require('../controllers/authController')
const requireAuthentication = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.get('/profile', requireAuthentication, profile)
router.post('/logout', logout)

module.exports = router