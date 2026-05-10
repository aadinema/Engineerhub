import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'

const Auth = () => {
  const [mode, setMode] = useState('signin')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const { login, register } = useAuth()

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsLoading(true)
    try {
      if (mode === 'signin') {
        await login({ email: form.email, password: form.password })
        navigate('/dashboard/leads')
      } else {
        await register({ name: form.name, email: form.email, password: form.password })
        setMode('signin')
      }
    } catch (submitError) {
      setError(submitError.message || 'Authentication failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="container mx-auto px-4 pt-28 pb-16 md:pb-24">
      <div className="max-w-md mx-auto rounded-2xl border border-border bg-card p-6 md:p-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">{mode === 'signin' ? 'Sign In' : 'Create Account'}</h1>
        <p className="text-sm text-muted-foreground mb-6">
          Access your account to manage requests, leads, and platform workflows.
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {mode === 'signup' ? (
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm"
              placeholder="Full Name"
            />
          ) : null}
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm"
            placeholder="Email"
          />
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm"
            placeholder="Password"
          />
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button
            disabled={isLoading}
            className="w-full rounded-lg bg-primary text-primary-foreground font-semibold py-3 hover:bg-primary/90 transition-colors disabled:opacity-70"
          >
            {isLoading ? 'Please wait...' : mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <button
          className="text-sm text-primary hover:underline mt-5"
          onClick={() => setMode((current) => (current === 'signin' ? 'signup' : 'signin'))}
        >
          {mode === 'signin' ? 'Need an account? Sign up' : 'Already registered? Sign in'}
        </button>
      </div>
    </section>
  )
}

export default Auth
