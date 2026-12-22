/**
 * Dirección de la API. Se define al compilar.
 * Todo lo que empieza con NEXT_PUBLIC_ viaja al navegador: nunca poner secretos acá.
 */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5002/api').replace(/\/+$/, '')
