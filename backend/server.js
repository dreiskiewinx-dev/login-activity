require('dotenv').config()

const app = require('./src/app')
const pool = require('./src/config/db')

const port = Number(process.env.PORT || 3000)

async function startServer() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be set to a random value of at least 32 characters.')
  }

  await pool.query('SELECT 1')
  app.listen(port, () => {
    console.log(`Authentication API listening on http://localhost:${port}`)
  })
}

startServer().catch((error) => {
  console.error('Unable to start the authentication API:', error.message)
  process.exitCode = 1
})