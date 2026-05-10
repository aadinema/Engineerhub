import { useCallback, useState } from 'react'
import { login as loginRequest, refresh as refreshRequest, register as registerRequest } from '../api/auth'
import { AuthContext } from './authContextObject'

const STORAGE_KEY = 'engineerhub_auth'

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  })

  const persist = (next) => {
    setSession(next)
    if (next) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  const register = useCallback(async (payload) => registerRequest(payload), [])

  const login = useCallback(async (payload) => {
    const response = await loginRequest(payload)
    persist(response.data)
    return response.data
  }, [])

  const logout = useCallback(() => persist(null), [])

  const refresh = useCallback(async () => {
    if (!session?.refreshToken) return null
    const response = await refreshRequest(session.refreshToken)
    persist({ ...session, ...response.data })
    return response.data
  }, [session])

  const value = {
    session,
    isAuthenticated: Boolean(session?.accessToken),
    register,
    login,
    logout,
    refresh,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
