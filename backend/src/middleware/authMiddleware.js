const jwt = require('jsonwebtoken')
const { COOKIE_NAME, cookieOptions } = require('../utils/token')

function requireAuthentication(req, res, next) {
  const token = req.cookies[COOKIE_NAME]

  if (!token) {
    return res.status(401).json({ message: 'Please log in to continue.' })
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const userId = Number(payload.sub)
    if (!Number.isSafeInteger(userId) || userId < 1) {
      throw new Error('Invalid user identifier')
    }

    req.userId = userId
    return next()
  } catch {
    res.clearCookie(COOKIE_NAME, cookieOptions())
    return res.status(401).json({ message: 'Your session has expired. Please log in again.' })
  }
}

module.exports = requireAuthentication