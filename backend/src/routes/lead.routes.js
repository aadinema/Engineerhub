import { Router } from 'express'
import { z } from 'zod'
import { getLeads, patchLeadStatus, submitLead } from '../controllers/lead.controller.js'
import { requireAuth } from '../middleware/auth.js'
import { requireRole } from '../middleware/rbac.js'
import { validate } from '../middleware/validate.js'

const leadBodySchema = z.object({
  inquiryType: z.string().optional(),
  existingClient: z.string().optional(),
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  phone: z.string().optional(),
  industry: z.string().optional(),
  location: z.string().optional(),
  message: z.string().optional(),
})

const router = Router()

router.post(
  '/',
  validate(
    z.object({
      body: leadBodySchema,
      query: z.object({}).optional(),
      params: z.object({}).optional(),
    })
  ),
  submitLead
)

router.get('/', requireAuth, requireRole('admin', 'manager'), getLeads)

router.patch(
  '/:id/status',
  requireAuth,
  requireRole('admin', 'manager'),
  validate(
    z.object({
      body: z.object({
        status: z.enum(['new', 'in_progress', 'qualified', 'closed']),
      }),
      params: z.object({ id: z.string().min(1) }),
      query: z.object({}).optional(),
    })
  ),
  patchLeadStatus
)

export default router
