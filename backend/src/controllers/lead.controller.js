import { createLead, listLeads, updateLeadStatus } from '../services/lead.service.js'
import { logAuditEvent } from '../services/audit.service.js'

export const submitLead = async (req, res, next) => {
  try {
    const lead = await createLead(req.validated.body)
    res.status(201).json({ success: true, data: lead })
  } catch (error) {
    next(error)
  }
}

export const getLeads = async (_req, res, next) => {
  try {
    const leads = await listLeads()
    res.json({ success: true, data: leads })
  } catch (error) {
    next(error)
  }
}

export const patchLeadStatus = async (req, res, next) => {
  try {
    const updated = await updateLeadStatus(req.validated.params.id, req.validated.body.status)
    await logAuditEvent({
      actorId: req.user.sub,
      actorRole: req.user.role,
      action: 'lead.status.updated',
      entity: 'lead',
      entityId: req.validated.params.id,
      metadata: { status: req.validated.body.status },
    })
    res.json({ success: true, data: updated })
  } catch (error) {
    next(error)
  }
}
