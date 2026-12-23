/**
 * Dirección de la API. Se define al compilar.
 * Todo lo que empieza con NEXT_PUBLIC_ viaja al navegador: nunca poner secretos acá.
 */
const LOCAL_API = process.env.NODE_ENV === 'production' ? '' : 'http://localhost:5002/api'

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || LOCAL_API).replace(/\/+$/, '')

/** Compilada sin API, la aplicación ofrece solo la demo. */
export const HAS_BACKEND = API_URL !== ''
