import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { LEAD_STATUSES } from 'src/lib/labels'
import type { LeadStatus } from 'src/types'

const StageDistribution = ({ byStatus }: { byStatus: Record<LeadStatus, number> }) => {
  const max = Math.max(1, ...Object.values(byStatus))

  return (
    <Box component='ul' sx={{ m: 0, p: 0, display: 'grid', gap: 4, listStyle: 'none' }}>
      {LEAD_STATUSES.map(({ value, label }) => (
        <Box key={value} component='li'>
          <Box sx={{ mb: 1, display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant='body2'>{label}</Typography>
            <Typography variant='body2' sx={{ fontWeight: 600 }}>
              {byStatus[value]}
            </Typography>
          </Box>
          <Box sx={{ height: 8, borderRadius: 1, bgcolor: 'action.selected' }}>
            <Box
              sx={{
                height: '100%',
                borderRadius: 1,
                bgcolor: 'primary.main',
                width: `${(byStatus[value] / max) * 100}%`
              }}
            />
          </Box>
        </Box>
      ))}
    </Box>
  )
}

export default StageDistribution
