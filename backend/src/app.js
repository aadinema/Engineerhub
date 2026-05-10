import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import morgan from 'morgan'
import { env } from './config/env.js'
import { errorHandler } from './middleware/errorHandler.js'
import { requestId } from './middleware/requestId.js'
import routes from './routes/index.js'

const app = express()

app.use(helmet())
app.use(
  cors({
    origin: env.CORS_ORIGIN.split(',').map((origin) => origin.trim()),
  })
)
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 250,
  })
)
app.use(requestId)
app.use(
  morgan(':method :url :status :response-time ms reqId=:req[x-request-id]')
)
app.use(express.json({ limit: '1mb' }))

app.get('/api', (_req, res) => {
  res.json({ success: true, message: 'EngineerHub API ready' })
})

app.use('/api', routes)
app.use(errorHandler)

export default app
