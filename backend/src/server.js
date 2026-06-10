import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import connectDB from './config/db.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'

// Routes
import authRoutes    from './routes/authRoutes.js'
import productRoutes from './routes/productRoutes.js'
import orderRoutes   from './routes/orderRoutes.js'
import userRoutes    from './routes/userRoutes.js'
import promoRoutes   from './routes/promoRoutes.js'
import paymentRoutes from './routes/paymentRoutes.js'
import uploadRoutes  from './routes/uploadRoutes.js'

// Connect to MongoDB
connectDB()

const app = express()

// ── Middleware ─────────────────────────────────────────────────────────────────

app.use(cors({
  origin:      process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods:     ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))

app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true }))

// Serve uploaded images statically
import path from 'path'
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')))

// Global rate limiter — 100 req / 15 min per IP
app.use('/api/', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later.' },
}))

// Stricter limiter on auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { success: false, message: 'Too many attempts, please try again later.' },
})
app.use('/api/auth/login',    authLimiter)
app.use('/api/auth/register', authLimiter)

// ── Health Check ───────────────────────────────────────────────────────────────

app.get('/health', (_req, res) => {
  res.json({
    success:     true,
    message:     '🌿 GreenBasket API is running',
    environment: process.env.NODE_ENV,
    timestamp:   new Date().toISOString(),
  })
})

// ── API Routes ─────────────────────────────────────────────────────────────────

app.use('/api/auth',     authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders',   orderRoutes)
app.use('/api/users',    userRoutes)
app.use('/api/promo',    promoRoutes)
app.use('/api/payment',  paymentRoutes)
app.use('/api/upload',   uploadRoutes)

// ── Error Handling ─────────────────────────────────────────────────────────────

app.use(notFound)
app.use(errorHandler)

// ── Start ──────────────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`
🌿 ─────────────────────────────────────────────
   GreenBasket API Server
   Port:        ${PORT}
   Environment: ${process.env.NODE_ENV}
   Health:      http://localhost:${PORT}/health
   API Base:    http://localhost:${PORT}/api
🌿 ─────────────────────────────────────────────
  `)
})

export default app
