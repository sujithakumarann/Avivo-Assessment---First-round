import express from 'express'
import cors from 'cors'
import userRoutes from './routes/userRoutes.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/', userRoutes)

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' })
})

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: 'Internal server error' })
})

export default app
