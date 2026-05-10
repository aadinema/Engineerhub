import { ContentBlock } from '../models/ContentBlock.js'

export const listContentBlocks = async () => {
  return ContentBlock.find().sort({ updatedAt: -1 }).lean()
}

export const upsertContentBlock = async ({ key, value, updatedBy }) => {
  return ContentBlock.findOneAndUpdate(
    { key },
    { key, value, updatedBy },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  )
}
