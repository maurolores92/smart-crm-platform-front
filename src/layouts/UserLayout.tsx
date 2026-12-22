import type { Theme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import type { ReactNode } from 'react'
import { useSettings } from 'src/@core/hooks/useSettings'
import Layout from 'src/@core/layouts/Layout'
import { useAuth } from 'src/context/AuthContext'
import { getNavItems } from 'src/navigation/vertical'
import AppBarContent from './components/AppBarContent'

const UserLayout = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth()
  const { settings, saveSettings } = useSettings()
  const hidden = useMediaQuery((theme: Theme) => theme.breakpoints.down('lg'))

  return (
    <Layout
      hidden={hidden}
      settings={settings}
      saveSettings={saveSettings}
      verticalLayoutProps={{
        navMenu: { navItems: getNavItems(Boolean(user?.isAdmin)) },
        appBar: {
          content: ({ toggleNavVisibility }) => (
            <AppBarContent
              hidden={hidden}
              settings={settings}
              saveSettings={saveSettings}
              toggleNavVisibility={toggleNavVisibility}
            />
          )
        }
      }}
    >
      {children}
    </Layout>
  )
}

export default UserLayout
