import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Icon from 'src/@core/components/icon'
import { formatDateTime } from 'src/lib/dates'
import { ACTIVITY_TYPES, findOption } from 'src/lib/labels'
import { getFullName } from 'src/lib/people'
import type { Activity } from 'src/types'

type Props = { activities: Activity[]; label: string; showLead?: boolean }

const ActivityList = ({ activities, label, showLead = false }: Props) => (
  <Box component='ol' aria-label={label} sx={{ m: 0, p: 0, display: 'grid', gap: 5, listStyle: 'none' }}>
    {activities.map(({ id, type, content, createdAt, user, lead }) => {
      const option = findOption(ACTIVITY_TYPES, type)

      return (
        <Box key={id} component='li' sx={{ display: 'flex', gap: 3 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              flexShrink: 0,
              display: 'grid',
              placeItems: 'center',
              borderRadius: '50%',
              bgcolor: 'action.selected',
              color: `${option.color}.main`
            }}
          >
            <Icon icon={option.icon} fontSize='1.125rem' />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 500 }}>
              {option.label}
              {showLead && lead && ` · ${lead.name}`}
            </Typography>
            <Typography sx={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{content}</Typography>
            <Typography variant='body2' sx={{ color: 'text.secondary' }}>
              {user && `${getFullName(user)} · `}
              {formatDateTime(createdAt)}
            </Typography>
          </Box>
        </Box>
      )
    })}
  </Box>
)

export default ActivityList
