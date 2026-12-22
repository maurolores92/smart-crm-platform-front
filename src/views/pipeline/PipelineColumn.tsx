import { useDroppable } from '@dnd-kit/core'
import Box from '@mui/material/Box'
import Chip, { type ChipProps } from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import type { Lead, LeadStatus } from 'src/types'
import DraggableLead from './DraggableLead'

export const COLUMN_GAP = 16

type Props = {
  id: LeadStatus
  title: string
  color: ChipProps['color']
  leads: Lead[]
  onOpen: (lead: Lead) => void
}

const PipelineColumn = ({ id, title, color, leads, onOpen }: Props) => {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <Box
      ref={setNodeRef}
      component='section'
      aria-label={title}
      sx={{
        p: 3,
        flex: '1 0 205px',
        minHeight: 420,
        borderRadius: 1,
        border: '1px solid',
        borderColor: isOver ? 'primary.main' : 'divider',
        bgcolor: isOver ? 'action.selected' : 'action.hover'
      }}
    >
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography component='h2' sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Chip size='small' color={color} label={leads.length} aria-label={`${leads.length} leads`} />
      </Box>
      <Box sx={{ display: 'grid', gap: 3 }}>
        {leads.map(lead => (
          <DraggableLead key={lead.id} lead={lead} onOpen={() => onOpen(lead)} />
        ))}
      </Box>
    </Box>
  )
}

export default PipelineColumn
