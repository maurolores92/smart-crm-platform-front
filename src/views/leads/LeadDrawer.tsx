import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import Typography from '@mui/material/Typography'
import { useState, type ReactNode } from 'react'
import Icon from 'src/@core/components/icon'
import OptionChip from 'src/components/OptionChip'
import { formatDate } from 'src/lib/dates'
import { findOption, LEAD_STATUSES, PRIORITIES } from 'src/lib/labels'
import { getFullName } from 'src/lib/people'
import type { Lead } from 'src/types'
import LeadActivity from './LeadActivity'
import LeadTasks from './LeadTasks'

const Detail = ({ label, children }: { label: string; children: ReactNode }) => (
  <div>
    <Typography component='dt' variant='body2' sx={{ color: 'text.secondary' }}>
      {label}
    </Typography>
    <Typography component='dd' sx={{ m: 0, whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>
      {children}
    </Typography>
  </div>
)

type Props = { lead: Lead; onEdit: () => void; onClose: () => void }

/** Ficha de un lead con sus datos, su actividad y sus tareas. */
const LeadDrawer = ({ lead, onEdit, onClose }: Props) => {
  const [tab, setTab] = useState('data')

  return (
    <Drawer
      open
      anchor='right'
      onClose={onClose}
      slotProps={{
        paper: { role: 'dialog', 'aria-labelledby': 'lead-title', sx: { width: { xs: '100%', sm: 520 } } }
      }}
    >
      <Box sx={{ p: 5, display: 'flex', gap: 3, alignItems: 'flex-start' }}>
        <Box sx={{ minWidth: 0, flexGrow: 1 }}>
          <Typography id='lead-title' variant='h5' component='h2' sx={{ overflowWrap: 'anywhere' }}>
            {lead.name}
          </Typography>
          <Typography sx={{ color: 'text.secondary' }}>{lead.company}</Typography>
          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <OptionChip option={findOption(LEAD_STATUSES, lead.status)} />
            <OptionChip
              option={{
                ...findOption(PRIORITIES, lead.priority),
                label: `Prioridad ${findOption(PRIORITIES, lead.priority).label.toLowerCase()}`
              }}
            />
          </Box>
        </Box>
        <Button size='small' variant='tonal' startIcon={<Icon icon='tabler:pencil' />} onClick={onEdit}>
          Editar
        </Button>
        <IconButton size='small' aria-label='Cerrar ficha' onClick={onClose}>
          <Icon icon='tabler:x' />
        </IconButton>
      </Box>
      <Tabs value={tab} onChange={(_event, value: string) => setTab(value)} sx={{ px: 5 }}>
        <Tab value='data' label='Datos' />
        <Tab value='activity' label='Actividad' />
        <Tab value='tasks' label='Tareas' />
      </Tabs>
      <Box sx={{ p: 5 }}>
        {tab === 'data' && (
          <Box component='dl' sx={{ m: 0, display: 'grid', gap: 4 }}>
            <Detail label='Email'>{lead.email}</Detail>
            <Detail label='Teléfono'>{lead.phone || 'Sin teléfono'}</Detail>
            <Detail label='Responsable'>{lead.assignedUser ? getFullName(lead.assignedUser) : 'Sin asignar'}</Detail>
            <Detail label='Creado'>{formatDate(lead.createdAt)}</Detail>
            <Detail label='Notas'>{lead.notes || 'Sin notas'}</Detail>
          </Box>
        )}
        {tab === 'activity' && <LeadActivity leadId={lead.id} />}
        {tab === 'tasks' && <LeadTasks leadId={lead.id} />}
      </Box>
    </Drawer>
  )
}

export default LeadDrawer
