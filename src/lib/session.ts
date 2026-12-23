const TOKEN_KEY = 'accessToken'
const DEMO_TOKEN = 'demo'

/** Avisa que la API dejó de aceptar la sesión. */
export const SESSION_EXPIRED_EVENT = 'session-expired'

export const getAccessToken = () => localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY)

export const isDemoSession = () => getAccessToken() === DEMO_TOKEN

/** La demo dura lo que la pestaña. */
export const startDemoSession = () => setAccessToken(DEMO_TOKEN, false)

/** Con `remember` la sesión sigue abierta al cerrar el navegador. */
export const setAccessToken = (token: string, remember: boolean) => {
  clearSession()
  const storage = remember ? localStorage : sessionStorage
  storage.setItem(TOKEN_KEY, token)
}

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(TOKEN_KEY)
}
