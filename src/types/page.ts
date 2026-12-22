import type { NextPage } from 'next'
import type { ReactElement, ReactNode } from 'react'

/**
 * - `private` (por defecto): requiere sesión.
 * - `admin`: requiere sesión de administrador.
 * - `guest`: solo sin sesión, como login y registro.
 * - `public`: siempre visible, como las páginas de error.
 */
export type PageAccess = 'private' | 'admin' | 'guest' | 'public'

export type AppPage = NextPage & {
  access?: PageAccess
  title?: string
  getLayout?: (page: ReactElement) => ReactNode
}
