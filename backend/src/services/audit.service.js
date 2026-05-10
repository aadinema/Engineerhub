import { AuditLog } from '../models/AuditLog.js'

export const logAuditEvent = async ({ actorId, actorRole, action, entity, entityId, metadata }) => {
  return AuditLog.create({
    actorId,
    actorRole,
    action,
    entity,
    entityId,
    metadata,
  })
}
