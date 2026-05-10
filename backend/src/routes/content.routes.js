import { Router } from 'express'
import { z } from 'zod'
import { getContentBlocks, putContentBlock } from '../controllers/content.controller.js'
import { requireAuth } from '../middleware/auth.js'
import { requireRole } from '../middleware/rbac.js'
import { validate } from '../middleware/validate.js'

const router = Router()

router.get('/', requireAuth, requireRole('admin', 'manager'), getContentBlocks)
router.put(
  '/',
  requireAuth,
  requireRole('admin'),
  validate(
    z.object({
      body: z.object({
        key: z.string().min(1),
        value: z.any(),
      }),
      query: z.object({}).optional(),
      params: z.object({}).optional(),
    })
  ),
  putContentBlock
)

export default router
