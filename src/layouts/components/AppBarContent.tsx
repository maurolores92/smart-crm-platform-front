import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import Icon from 'src/@core/components/icon'
import type { Settings } from 'src/@core/context/settingsContext'
import ModeToggler from 'src/@core/layouts/components/shared-components/ModeToggler'
import UserDropdown from 'src/@core/layouts/components/shared-components/UserDropdown'
import { isDemoSession } from 'src/lib/session'

type Props = {
  hidden: boolean
  settings: Settings
  toggleNavVisibility: () => void
  saveSettings: (values: Settings) => void
}

const AppBarContent = ({ hidden, settings, saveSettings, toggleNavVisibility }: Props) => (
  <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', gap: 1 }}>
    {hidden && (
      <IconButton color='inherit' aria-label='Abrir menú' onClick={toggleNavVisibility} sx={{ ml: -2 }}>
        <Icon fontSize='1.5rem' icon='tabler:menu-2' />
      </IconButton>
    )}
    <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center' }}>
      {isDemoSession() && <Chip size='small' color='warning' variant='outlined' label='Modo demo' sx={{ mr: 2 }} />}
      <ModeToggler settings={settings} saveSettings={saveSettings} />
      <UserDropdown />
    </Box>
  </Box>
)

export default AppBarContent
