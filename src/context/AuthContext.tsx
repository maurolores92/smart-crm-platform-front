import { useQueryClient } from '@tanstack/react-query'
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import toast from 'react-hot-toast'
import { clearSession, getAccessToken, SESSION_EXPIRED_EVENT, setAccessToken, startDemoSession } from 'src/lib/session'
import { authApi, type Credentials, type RegisterInput } from 'src/services/api'
import { isUnauthorized } from 'src/services/http'
import type { AuthUser } from 'src/types'

type AuthContextValue = {
  user: AuthUser | null
  loading: boolean
  login: (credentials: Credentials, remember: boolean) => Promise<void>
  register: (input: RegisterInput) => Promise<void>
  enterDemo: () => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const queryClient = useQueryClient()
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  const logout = useCallback(() => {
    clearSession()
    setUser(null)
    queryClient.clear()
  }, [queryClient])

  useEffect(() => {
    const handleExpired = () => {
      logout()
      toast.error('Tu sesión se cerró. Volvé a ingresar.')
    }
    const restore = async () => {
      try {
        if (getAccessToken()) setUser(await authApi.me())
      } catch (error) {
        if (!isUnauthorized(error)) toast.error('No pudimos conectarnos con el servidor. Probá de nuevo en un momento.')
      }
      setLoading(false)
    }
    window.addEventListener(SESSION_EXPIRED_EVENT, handleExpired)
    void restore()

    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpired)
  }, [logout])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      login: async (credentials, remember) => {
        const session = await authApi.login(credentials)
        setAccessToken(session.accessToken, remember)
        setUser(session.user)
      },
      register: async input => {
        const session = await authApi.register(input)
        setAccessToken(session.accessToken, false)
        setUser(session.user)
      },
      enterDemo: async () => {
        startDemoSession()
        setUser(await authApi.me())
      },
      logout
    }),
    [user, loading, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe usarse dentro de <AuthProvider>')

  return context
}
