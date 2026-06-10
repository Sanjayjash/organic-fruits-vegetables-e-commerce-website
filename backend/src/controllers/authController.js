import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { sendTokenResponse } from '../utils/jwt.js'
import { sendWelcomeEmail } from '../utils/email.js'

// POST /api/auth/register
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body
    const existing = await User.findOne({ email })
    if (existing) return res.status(409).json({ success: false, message: 'Email already in use' })

    const user = await User.create({ name, email, password })
    await sendWelcomeEmail(user)
    sendTokenResponse(user, 201, res)
  } catch (err) { next(err) }
}

// POST /api/auth/login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email }).select('+password')
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' })
    }
    sendTokenResponse(user, 200, res)
  } catch (err) { next(err) }
}

// POST /api/auth/refresh
export const refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body
    if (!refreshToken) return res.status(400).json({ success: false, message: 'Refresh token required' })

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET)
    const user    = await User.findById(decoded.id)
    if (!user) return res.status(401).json({ success: false, message: 'User not found' })

    sendTokenResponse(user, 200, res)
  } catch (err) {
    res.status(401).json({ success: false, message: 'Invalid or expired refresh token' })
  }
}

// GET /api/auth/me
export const getMe = async (req, res) => {
  res.json({ success: true, user: req.user })
}

// PUT /api/auth/me
export const updateMe = async (req, res, next) => {
  try {
    const { name, email } = req.body
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, email },
      { new: true, runValidators: true }
    )
    res.json({ success: true, user })
  } catch (err) { next(err) }
}

// PUT /api/auth/change-password
export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body
    const user = await User.findById(req.user._id).select('+password')
    if (!(await user.comparePassword(currentPassword))) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' })
    }
    user.password = newPassword
    await user.save()
    sendTokenResponse(user, 200, res)
  } catch (err) { next(err) }
}

// POST /api/auth/logout
export const logout = (_req, res) => {
  res.json({ success: true, message: 'Logged out successfully' })
}
