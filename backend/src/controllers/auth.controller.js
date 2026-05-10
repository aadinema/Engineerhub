import { loginUser, registerUser, requestPasswordReset, resetPassword, rotateRefreshToken } from '../services/auth.service.js'

export const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.validated.body)
    res.status(201).json({
      success: true,
      data: { id: user._id, name: user.name, email: user.email, role: user.role },
    })
  } catch (error) {
    next(error)
  }
}

export const login = async (req, res, next) => {
  try {
    const data = await loginUser(req.validated.body)
    res.json({ success: true, data })
  } catch (error) {
    next(error)
  }
}

export const refresh = async (req, res, next) => {
  try {
    const token = req.validated.body.refreshToken
    const data = await rotateRefreshToken(token)
    res.json({ success: true, data })
  } catch (error) {
    next(error)
  }
}

export const forgotPassword = async (req, res, next) => {
  try {
    const { resetToken } = await requestPasswordReset(req.validated.body.email)
    res.json({
      success: true,
      message: 'If this email exists, reset instructions were generated.',
      data: resetToken ? { resetToken } : null,
    })
  } catch (error) {
    next(error)
  }
}

export const performPasswordReset = async (req, res, next) => {
  try {
    await resetPassword({
      token: req.validated.body.token,
      newPassword: req.validated.body.newPassword,
    })
    res.json({ success: true, message: 'Password reset successful' })
  } catch (error) {
    next(error)
  }
}
