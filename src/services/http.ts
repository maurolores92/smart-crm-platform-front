import axios from 'axios'
import { API_URL } from 'src/configs/env'
import { clearSession, getAccessToken, isDemoSession, SESSION_EXPIRED_EVENT } from 'src/lib/session'

/** Acá un 401 es la respuesta esperada, no una sesión vencida. */
const SESSION_PATHS = ['/auth/login', '/auth/register']

export const client = axios.create({ baseURL: API_URL, timeout: 30_000 })

client.interceptors.request.use(async config => {
  const token = getAccessToken()
  if (token) config.headers.Authorization = `Bearer ${token}`

  if (isDemoSession()) {
    // Se descarga solo si alguien entra a la demo.
    const { demoAdapter } = await import('src/demo/adapter')
    config.adapter = demoAdapter
  }

  return config
})

client.interceptors.response.use(undefined, (error: unknown) => {
  if (isUnauthorized(error) && axios.isAxiosError(error) && !SESSION_PATHS.includes(error.config?.url ?? '')) {
    clearSession()
    window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT))
  }
  throw error
})

/** Los filtros vacíos no se envían. */
const withoutEmpty = (params: object = {}) =>
  Object.fromEntries(Object.entries(params).filter(([, value]) => value !== ''))

export const http = {
  get: async <T>(url: string, params?: object) => (await client.get<T>(url, { params: withoutEmpty(params) })).data,
  post: async <T>(url: string, body?: unknown) => (await client.post<T>(url, body)).data,
  put: async <T>(url: string, body?: unknown) => (await client.put<T>(url, body)).data,
  patch: async <T>(url: string, body?: unknown) => (await client.patch<T>(url, body)).data,
  remove: async (url: string) => {
    await client.delete(url)
  }
}

export const isUnauthorized = (error: unknown) => axios.isAxiosError(error) && error.response?.status === 401

/** Mensaje de la API si vino uno legible; si no, el texto de respaldo. */
export const getErrorMessage = (error: unknown, fallback: string): string => {
  if (!axios.isAxiosError<{ message?: string | string[] }>(error) || error.response?.status === 500) return fallback
  const message = error.response?.data?.message

  return (Array.isArray(message) ? message[0] : message) || fallback
}
