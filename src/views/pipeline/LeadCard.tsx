import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import OptionChip from 'src/components/OptionChip'
import UserAvatar from 'src/components/UserAvatar'
import { findOption, PRIORITIES } from 'src/lib/labels'
import { getFullName } from 'src/lib/people'
import type { Lead } from 'src/types'

const LeadCard = ({ lead, raised = false }: { lead: Lead; raised?: boolean }) => (
  <Card sx={{ p: 3, boxShadow: raised ? 8 : 1 }}>
    <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
      <Typography sx={{ fontWeight: 500, overflowWrap: 'anywhere' }}>{lead.name}</Typography>
      <OptionChip option={findOption(PRIORITIES, lead.priority)} />
    </Box>
    <Typography variant='body2' sx={{ color: 'text.secondary', overflowWrap: 'anywhere' }}>
      {lead.company}
    </Typography>
    <Box sx={{ mt: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
      {lead.assignedUser && <UserAvatar user={lead.assignedUser} size={24} />}
      <Typography variant='body2' sx={{ color: 'text.secondary' }}>
        {lead.assignedUser ? getFullName(lead.assignedUser) : 'Sin asignar'}
      </Typography>
    </Box>
  </Card>
)

export default LeadCard
