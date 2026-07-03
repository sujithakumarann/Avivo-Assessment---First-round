import dotenv from 'dotenv'
dotenv.config()

import app from './app.js'
import { pool } from './config/db.js'

const PORT = process.env.PORT || 3000

const start = async () => {
  try {

    await pool.query('SELECT 1')
    console.log('✅ Connected to MySQL database')

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`)
      console.log(`   Try: http://localhost:${PORT}/users`)
    })
  } catch (err) {
    console.error('❌ Failed to connect to database:', err.message)
    console.error('   Check your .env values and that MySQL is running.')
    process.exit(1)
  }
}

start()
