import { apiRequest } from './client'

export const fetchContentBlocks = (accessToken) =>
  apiRequest('/content', {
    headers: { Authorization: `Bearer ${accessToken}` },
  })

export const upsertContentBlock = (accessToken, body) =>
  apiRequest('/content', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${accessToken}` },
    body: JSON.stringify(body),
  })
