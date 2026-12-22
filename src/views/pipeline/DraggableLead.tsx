import { useDraggable } from '@dnd-kit/core'
import Box from '@mui/material/Box'
import type { Lead } from 'src/types'
import LeadCard from './LeadCard'

const DraggableLead = ({ lead, onOpen }: { lead: Lead; onOpen: () => void }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: lead.id })

  return (
    <Box
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      aria-roledescription='tarjeta que se puede mover'
      onClick={onOpen}
      onKeyDown={event => {
        listeners?.onKeyDown?.(event)
        if (event.key === 'Enter') onOpen()
      }}
      sx={{ cursor: 'grab', borderRadius: 1, touchAction: 'manipulation', opacity: isDragging ? 0.4 : 1 }}
    >
      <LeadCard lead={lead} />
    </Box>
  )
}

export default DraggableLead
