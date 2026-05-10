import { apiRequest } from './client'

export const fetchMetrics = (accessToken) =>
  apiRequest('/observability/metrics', {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
