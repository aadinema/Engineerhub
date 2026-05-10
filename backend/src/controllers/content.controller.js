import { listContentBlocks, upsertContentBlock } from '../services/content.service.js'
import { logAuditEvent } from '../services/audit.service.js'

export const getContentBlocks = async (_req, res, next) => {
  try {
    const blocks = await listContentBlocks()
    res.json({ success: true, data: blocks })
  } catch (error) {
    next(error)
  }
}

export const putContentBlock = async (req, res, next) => {
  try {
    const block = await upsertContentBlock({
      ...req.validated.body,
      updatedBy: req.user.sub,
    })
    await logAuditEvent({
      actorId: req.user.sub,
      actorRole: req.user.role,
      action: 'content.upserted',
      entity: 'content_block',
      entityId: block._id.toString(),
      metadata: { key: req.validated.body.key },
    })
    res.json({ success: true, data: block })
  } catch (error) {
    next(error)
  }
}
