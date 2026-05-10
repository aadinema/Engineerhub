import { Router } from 'express'
import { z } from 'zod'
import { forgotPassword, login, performPasswordReset, refresh, register } from '../controllers/auth.controller.js'
import { validate } from '../middleware/validate.js'

const router = Router()

router.post(
  '/register',
  validate(
    z.object({
      body: z.object({
        name: z.string().min(2),
        email: z.string().email(),
        password: z.string().min(8),
      }),
      query: z.object({}).optional(),
      params: z.object({}).optional(),
    })
  ),
  register
)

router.post(
  '/login',
  validate(
    z.object({
      body: z.object({
        email: z.string().email(),
        password: z.string().min(8),
      }),
      query: z.object({}).optional(),
      params: z.object({}).optional(),
    })
  ),
  login
)

router.post(
  '/refresh',
  validate(
    z.object({
      body: z.object({
        refreshToken: z.string().min(10),
      }),
      query: z.object({}).optional(),
      params: z.object({}).optional(),
    })
  ),
  refresh
)

router.post(
  '/forgot-password',
  validate(
    z.object({
      body: z.object({
        email: z.string().email(),
      }),
      query: z.object({}).optional(),
      params: z.object({}).optional(),
    })
  ),
  forgotPassword
)

router.post(
  '/reset-password',
  validate(
    z.object({
      body: z.object({
        token: z.string().min(10),
        newPassword: z.string().min(8),
      }),
      query: z.object({}).optional(),
      params: z.object({}).optional(),
    })
  ),
  performPasswordReset
)

export default router
