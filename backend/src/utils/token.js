const jwt = require('jsonwebtoken')

const COOKIE_NAME = 'login_session'
const SESSION_TTL_SECONDS = 60 * 60 * 8
const REMEMBER_TTL_SECONDS = 60 * 60 * 24 * 7

function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  }
}

function issueToken(userId, remember) {
  const expiresIn = remember ? REMEMBER_TTL_SECONDS : SESSION_TTL_SECONDS
  const token = jwt.sign({ sub: String(userId) }, process.env.JWT_SECRET, { expiresIn })

  return {
    token,
    cookieOptions: {
      ...cookieOptions(),
      ...(remember ? { maxAge: REMEMBER_TTL_SECONDS * 1000 } : {}),
    },
  }
}

module.exports = { COOKIE_NAME, cookieOptions, issueToken }