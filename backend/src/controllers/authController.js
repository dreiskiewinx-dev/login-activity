const bcrypt = require('bcrypt')
const pool = require('../config/db')
const { COOKIE_NAME, cookieOptions, issueToken } = require('../utils/token')
const { validateLogin, validateRegistration } = require('../utils/validation')

const SALT_ROUNDS = 12

function publicUser(row) {
  return {
    id: row.id,
    username: row.username,
    firstname: row.firstname,
    lastname: row.lastname,
    address: row.address,
    createdat: row.createdat,
    updatedat: row.updatedat,
  }
}

async function register(req, res, next) {
  const { error, value } = validateRegistration(req.body)
  if (error) return res.status(400).json({ message: error })

  try {
    const passwordHash = await bcrypt.hash(value.password, SALT_ROUNDS)
    await pool.execute(
      'INSERT INTO users (username, password, firstname, lastname, address) VALUES (?, ?, ?, ?, ?)',
      [value.username, passwordHash, value.firstname, value.lastname, value.address],
    )

    return res.status(201).json({ message: 'Your account has been created. You can now log in.' })
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'That username is already in use.' })
    }
    return next(err)
  }
}

async function login(req, res, next) {
  const { error, value } = validateLogin(req.body)
  if (error) return res.status(400).json({ message: error })

  try {
    const [rows] = await pool.execute(
      'SELECT id, username, password, firstname, lastname, address, createdat, updatedat FROM users WHERE username = ? LIMIT 1',
      [value.username],
    )
    const user = rows[0]
    const validPassword = user && await bcrypt.compare(value.password, user.password)

    if (!validPassword) {
      return res.status(401).json({ message: 'Incorrect username or password.' })
    }

    const session = issueToken(user.id, value.remember)
    res.cookie(COOKIE_NAME, session.token, session.cookieOptions)
    return res.json({ user: publicUser(user) })
  } catch (err) {
    return next(err)
  }
}

async function profile(req, res, next) {
  try {
    const [rows] = await pool.execute(
      'SELECT id, username, firstname, lastname, address, createdat, updatedat FROM users WHERE id = ? LIMIT 1',
      [req.userId],
    )
    if (!rows[0]) {
      res.clearCookie(COOKIE_NAME, cookieOptions())
      return res.status(401).json({ message: 'Your account could not be found. Please log in again.' })
    }

    return res.json({ user: publicUser(rows[0]) })
  } catch (err) {
    return next(err)
  }
}

function logout(req, res) {
  res.clearCookie(COOKIE_NAME, cookieOptions())
  return res.json({ message: 'You have been logged out.' })
}

module.exports = { login, logout, profile, register }