import { Router } from 'express'
import { AuditLog } from '../models/AuditLog.js'
import { Lead } from '../models/Lead.js'
import { User } from '../models/User.js'
import { requireAuth } from '../middleware/auth.js'
import { requireRole } from '../middleware/rbac.js'

const router = Router()

router.get('/metrics', requireAuth, requireRole('admin', 'manager'), async (_req, res, next) => {
  try {
    const [users, leads, newLeads, auditEvents] = await Promise.all([
      User.countDocuments(),
      Lead.countDocuments(),
      Lead.countDocuments({ status: 'new' }),
      AuditLog.countDocuments(),
    ])

    res.json({
      success: true,
      data: { users, leads, newLeads, auditEvents },
    })
  } catch (error) {
    next(error)
  }
})

export default router
