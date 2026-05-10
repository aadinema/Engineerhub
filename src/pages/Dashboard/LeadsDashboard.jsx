import { useEffect, useState } from 'react'
import { fetchLeads } from '../../api/leads'
import { useAuth } from '../../context/useAuth'

const LeadsDashboard = () => {
  const { session } = useAuth()
  const [leads, setLeads] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetchLeads(session.accessToken)
        setLeads(response.data)
      } catch {
        setError('Unable to load leads. Ensure backend is running and authorized account has manager/admin role.')
      }
    }

    load()
  }, [session.accessToken])

  return (
    <section className="container mx-auto px-4 pt-28 pb-16 md:pb-24">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Lead Pipeline Dashboard</h1>
      {error ? <p className="text-red-600 mb-4">{error}</p> : null}
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left px-4 py-3">Name</th>
              <th className="text-left px-4 py-3">Email</th>
              <th className="text-left px-4 py-3">Company</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead._id} className="border-t border-border">
                <td className="px-4 py-3">{lead.name}</td>
                <td className="px-4 py-3">{lead.email}</td>
                <td className="px-4 py-3">{lead.company || '-'}</td>
                <td className="px-4 py-3 capitalize">{lead.status.replace('_', ' ')}</td>
                <td className="px-4 py-3">{new Date(lead.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
            {leads.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-muted-foreground" colSpan={5}>
                  No leads found yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default LeadsDashboard
