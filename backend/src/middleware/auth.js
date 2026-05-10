import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import { ApiError } from '../utils/ApiError.js'

export const requireAuth = (req, _res, next) => {
  const authHeader = req.headers.authorization
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null

  if (!token) {
    return next(new ApiError(401, 'Unauthorized'))
  }

  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET)
    req.user = payload
    return next()
  } catch {
    return next(new ApiError(401, 'Invalid or expired token'))
  }
}
