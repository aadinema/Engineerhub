import bcrypt from 'bcryptjs'
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import { User } from '../models/User.js'
import { ApiError } from '../utils/ApiError.js'
import { signAccessToken, signRefreshToken } from '../utils/tokens.js'

export const registerUser = async ({ name, email, password }) => {
  const exists = await User.findOne({ email })
  if (exists) throw new ApiError(409, 'Email already in use')

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await User.create({ name, email, passwordHash })
  return user
}

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email })
  if (!user) throw new ApiError(401, 'Invalid credentials')

  const isValid = await bcrypt.compare(password, user.passwordHash)
  if (!isValid) throw new ApiError(401, 'Invalid credentials')

  const payload = { sub: user._id.toString(), role: user.role, email: user.email }
  const accessToken = signAccessToken(payload)
  const refreshToken = signRefreshToken(payload)
  user.refreshToken = refreshToken
  await user.save()

  return {
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
    accessToken,
    refreshToken,
  }
}

export const rotateRefreshToken = async (token) => {
  if (!token) throw new ApiError(401, 'Missing refresh token')

  let payload
  try {
    payload = jwt.verify(token, env.JWT_REFRESH_SECRET)
  } catch {
    throw new ApiError(401, 'Invalid refresh token')
  }

  const user = await User.findById(payload.sub)
  if (!user || user.refreshToken !== token) throw new ApiError(401, 'Invalid refresh token')

  const newPayload = { sub: user._id.toString(), role: user.role, email: user.email }
  const accessToken = signAccessToken(newPayload)
  const refreshToken = signRefreshToken(newPayload)
  user.refreshToken = refreshToken
  await user.save()

  return { accessToken, refreshToken }
}

export const requestPasswordReset = async (email) => {
  const user = await User.findOne({ email })
  if (!user) return { resetToken: null }

  const resetToken = crypto.randomBytes(32).toString('hex')
  user.resetToken = resetToken
  user.resetTokenExpiresAt = new Date(Date.now() + 30 * 60 * 1000)
  await user.save()
  return { resetToken }
}

export const resetPassword = async ({ token, newPassword }) => {
  const user = await User.findOne({
    resetToken: token,
    resetTokenExpiresAt: { $gt: new Date() },
  })
  if (!user) throw new ApiError(400, 'Invalid or expired reset token')

  user.passwordHash = await bcrypt.hash(newPassword, 10)
  user.resetToken = null
  user.resetTokenExpiresAt = null
  await user.save()
}
