import { useRouter } from 'next/router'
import { useEffect, type ReactNode } from 'react'
import Spinner from 'src/@core/components/spinner'
import { useAuth } from 'src/context/AuthContext'
import { getSafeReturnUrl, HOME_ROUTE } from 'src/lib/navigation'
import type { PageAccess } from 'src/types/page'

/** Decide quién puede ver cada página. La API vuelve a comprobarlo en cada pedido. */
const AccessGuard = ({ access, children }: { access: PageAccess; children: ReactNode }) => {
  const { user, loading } = useAuth()
  const router = useRouter()

  const mustLogin = (access === 'private' || access === 'admin') && !user
  const mustLeave = (access === 'guest' && Boolean(user)) || (access === 'admin' && user?.isAdmin === false)

  useEffect(() => {
    if (!router.isReady || loading) return

    if (mustLogin) {
      void router.replace({ pathname: '/login', query: router.asPath === '/' ? {} : { returnUrl: router.asPath } })
    } else if (mustLeave) {
      void router.replace((access === 'guest' && getSafeReturnUrl(router.query.returnUrl)) || HOME_ROUTE)
    }
    // `router` cambia en cada navegación; alcanza con reaccionar a la sesión y a la página.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.isReady, loading, mustLogin, mustLeave])

  if (access !== 'public' && (loading || mustLogin || mustLeave)) return <Spinner />

  return children
}

export default AccessGuard
