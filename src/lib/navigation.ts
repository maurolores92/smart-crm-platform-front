export const HOME_ROUTE = '/dashboards'

/** Acepta solo rutas internas, para que `returnUrl` no sirva para redirigir a otro sitio. */
export const getSafeReturnUrl = (returnUrl: unknown): string | null => {
  if (typeof returnUrl !== 'string' || !/^\/[^/\\]/.test(returnUrl)) return null

  return returnUrl
}
