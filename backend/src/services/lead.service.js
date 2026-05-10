import { Lead } from '../models/Lead.js'

export const createLead = async (payload) => {
  return Lead.create(payload)
}

export const listLeads = async () => {
  return Lead.find().sort({ createdAt: -1 }).lean()
}

export const updateLeadStatus = async (id, status) => {
  return Lead.findByIdAndUpdate(id, { status }, { new: true })
}
