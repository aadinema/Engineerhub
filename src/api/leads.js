import { apiRequest } from './client'

export const submitLead = (body) =>
  apiRequest('/contact', {
    method: 'POST',
    body: JSON.stringify(body),
  })

export const fetchLeads = (accessToken) =>
  apiRequest('/leads', {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
