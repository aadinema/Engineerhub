import { apiRequest } from './client'

export const register = (body) =>
  apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(body),
  })

export const login = (body) =>
  apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(body),
  })

export const refresh = (refreshToken) =>
  apiRequest('/auth/refresh', {
    method: 'POST',
    body: JSON.stringify({ refreshToken }),
  })
