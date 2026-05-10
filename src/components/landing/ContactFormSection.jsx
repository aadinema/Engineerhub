import { useEffect, useState } from 'react'
import { submitLead } from '../../api/leads'

const initialForm = {
  inquiryType: 'General Inquiry',
  existingClient: 'No',
  name: '',
  email: '',
  company: '',
  phone: '',
  industry: '',
  location: '',
  message: '',
}

const ContactFormSection = () => {
  const [formData, setFormData] = useState(initialForm)
  const [error, setError] = useState('')
  const [submitStatus, setSubmitStatus] = useState('idle')
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return

    const timeoutId = setTimeout(() => {
      setToast(null)
    }, 3500)

    return () => clearTimeout(timeoutId)
  }, [toast])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
    setError('')
    if (submitStatus === 'success') {
      setSubmitStatus('idle')
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please provide your name and a valid email address.')
      setSubmitStatus('error')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(formData.email)) {
      setError('Please enter a valid email address.')
      setSubmitStatus('error')
      return
    }

    try {
      setError('')
      setSubmitStatus('loading')
      await submitLead(formData)

      setFormData(initialForm)
      setSubmitStatus('success')
      setToast({
        type: 'success',
        message: 'Request sent successfully. Our team will reach out shortly.',
      })
    } catch {
      setError('Something went wrong while sending your request. Please try again.')
      setSubmitStatus('error')
      setToast({
        type: 'error',
        message: 'Failed to send your request. Please try again.',
      })
    }
  }

  return (
    <section className="container mx-auto px-4 py-16 md:py-24" id="contact">
      {toast ? (
        <div
          className={`fixed right-4 top-24 z-[60] max-w-sm rounded-lg border px-4 py-3 text-sm shadow-lg ${
            toast.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-red-200 bg-red-50 text-red-700'
          }`}
          role="status"
          aria-live="polite"
        >
          {toast.message}
        </div>
      ) : null}
      <div className="max-w-3xl mx-auto rounded-2xl border border-border bg-card p-6 md:p-8 bt-fade-up">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">Let&apos;s Talk</h2>
        <p className="text-sm text-muted-foreground mb-6">Tell us what you need and we&apos;ll take it from there.</p>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
          <select
            name="inquiryType"
            value={formData.inquiryType}
            onChange={handleChange}
            className="rounded-lg border border-border bg-background px-4 py-3 text-sm md:col-span-2"
          >
            <option>General Inquiry</option>
            <option>Request Demo</option>
            <option>Support</option>
          </select>
          <select
            name="existingClient"
            value={formData.existingClient}
            onChange={handleChange}
            className="rounded-lg border border-border bg-background px-4 py-3 text-sm md:col-span-2"
          >
            <option>Yes</option>
            <option>No</option>
          </select>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="rounded-lg border border-border bg-background px-4 py-3 text-sm"
            placeholder="Your Name *"
          />
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="rounded-lg border border-border bg-background px-4 py-3 text-sm"
            placeholder="Email *"
          />
          <input
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="rounded-lg border border-border bg-background px-4 py-3 text-sm"
            placeholder="Company"
          />
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="rounded-lg border border-border bg-background px-4 py-3 text-sm"
            placeholder="Phone"
          />
          <input
            name="industry"
            value={formData.industry}
            onChange={handleChange}
            className="rounded-lg border border-border bg-background px-4 py-3 text-sm md:col-span-2"
            placeholder="Industry"
          />
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="rounded-lg border border-border bg-background px-4 py-3 text-sm md:col-span-2"
            placeholder="Location(s)"
          />
          <textarea
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            className="rounded-lg border border-border bg-background px-4 py-3 text-sm md:col-span-2"
            placeholder="Message"
          />
          {error ? <p className="md:col-span-2 text-sm text-red-500">{error}</p> : null}
          {submitStatus === 'success' ? (
            <p className="md:col-span-2 text-sm text-green-600">
              Thanks! Your request was captured. We&apos;ll contact you within 24 hours.
            </p>
          ) : null}
          <button
            type="submit"
            disabled={submitStatus === 'loading'}
            className="md:col-span-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
          >
            {submitStatus === 'loading' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default ContactFormSection
