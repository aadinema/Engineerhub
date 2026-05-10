import mongoose from 'mongoose'

const leadSchema = new mongoose.Schema(
  {
    inquiryType: { type: String, default: 'General Inquiry' },
    existingClient: { type: String, default: 'No' },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    company: { type: String, default: '' },
    phone: { type: String, default: '' },
    industry: { type: String, default: '' },
    location: { type: String, default: '' },
    message: { type: String, default: '' },
    status: { type: String, enum: ['new', 'in_progress', 'qualified', 'closed'], default: 'new' },
  },
  { timestamps: true }
)

export const Lead = mongoose.model('Lead', leadSchema)
