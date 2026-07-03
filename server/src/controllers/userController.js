import { pool } from '../config/db.js'

const SELECT_FIELDS = `
  id,
  first_name   AS firstName,
  last_name    AS lastName,
  email,
  phone,
  company_name AS companyName,
  role,
  country,
  image
`

export const getUsers = async (req, res) => {
  try {

    const skip = Number(req.query.skip) || 0
    const limit = Number(req.query.limit) || 0

    const [rows] = limit > 0
      ? await pool.query(
          `SELECT ${SELECT_FIELDS} FROM users ORDER BY id ASC LIMIT ? OFFSET ?`,
          [limit, skip]
        )
      : await pool.query(`SELECT ${SELECT_FIELDS} FROM users ORDER BY id ASC`)

    const [[{ total }]] = await pool.query('SELECT COUNT(*) AS total FROM users')

    res.status(200).json({ users: rows, total })
  } catch (err) {
    // Graceful handling of DB connectivity issues rather than a raw 500 crash trace.
    console.error('Error fetching users:', err.message)
    res.status(500).json({
      message: 'Unable to fetch users right now. Please try again shortly.',
    })
  }
}