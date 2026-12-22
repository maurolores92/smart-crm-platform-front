import { useRouter } from 'next/router'
import { useEffect } from 'react'
import Spinner from 'src/@core/components/spinner'
import { HOME_ROUTE } from 'src/lib/navigation'
import type { AppPage } from 'src/types/page'

const HomePage: AppPage = () => {
  const router = useRouter()

  useEffect(() => {
    void router.replace(HOME_ROUTE)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <Spinner />
}

HomePage.getLayout = page => page

export default HomePage
