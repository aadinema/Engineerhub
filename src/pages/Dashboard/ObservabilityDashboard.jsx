import { useEffect, useState } from 'react'
import { fetchMetrics } from '../../api/observability'
import { useAuth } from '../../context/useAuth'

const ObservabilityDashboard = () => {
  const { session } = useAuth()
  const [metrics, setMetrics] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchMetrics(session.accessToken)
      .then((response) => setMetrics(response.data))
      .catch(() => setError('Unable to load metrics.'))
  }, [session.accessToken])

  return (
    <section className="container mx-auto px-4 pt-28 pb-16 md:pb-24">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Observability Metrics</h1>
      {error ? <p className="text-red-600">{error}</p> : null}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          ['Users', metrics?.users],
          ['Total Leads', metrics?.leads],
          ['New Leads', metrics?.newLeads],
          ['Audit Events', metrics?.auditEvents],
        ].map(([label, value]) => (
          <article key={label} className="rounded-xl border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-3xl font-bold mt-2">{value ?? '--'}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ObservabilityDashboard
