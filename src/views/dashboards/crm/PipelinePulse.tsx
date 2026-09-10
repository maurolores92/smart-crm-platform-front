import { Box, Typography } from '@mui/material'
import { Theme, useTheme } from '@mui/material/styles'
import { hexToRGBA } from 'src/@core/utils/hex-to-rgba'
import { formatCompact } from './format'
import { pipelineStages, type PipelineStageId } from './demoData'

const stageColor = (id: PipelineStageId, theme: Theme) => {
  const map = {
    New: theme.palette.info.main,
    Contacted: theme.palette.warning.main,
    Proposal: theme.palette.primary.main,
    Negotiation: theme.palette.secondary.light,
    Closed: theme.palette.success.main
  }

  return map[id]
}

const PipelinePulse = () => {
  const theme = useTheme()
  const total = pipelineStages.reduce((sum, stage) => sum + stage.count, 0)

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', mb: 3, gap: 2 }}>
        <Box>
          <Typography variant='h6' sx={{ fontWeight: 600 }}>
            Pulso del pipeline
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            Cómo se mueve la cartera esta semana · {total} oportunidades activas
          </Typography>
        </Box>
        <Typography variant='body2' color='text.secondary' sx={{ whiteSpace: 'nowrap' }}>
          Valor total {formatCompact(pipelineStages.reduce((sum, stage) => sum + stage.value, 0))}
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'stretch',
          gap: 1,
          overflowX: 'auto',
          pt: 4,
          pb: 1
        }}
      >
        {pipelineStages.map((stage, index) => (
          <Box
            key={stage.id}
            sx={{
              flex: `${Math.max(stage.count, 8)} 1 0`,
              minWidth: 112,
              position: 'relative'
            }}
          >
            {index > 0 && stage.conversionFromPrevious !== null && (
              <Typography
                variant='caption'
                sx={{
                  position: 'absolute',
                  top: -18,
                  left: -18,
                  color: 'text.disabled',
                  fontWeight: 600,
                  letterSpacing: '0.04em'
                }}
              >
                {stage.conversionFromPrevious}%
              </Typography>
            )}
            <Box
              sx={{
                borderRadius: 1.5,
                px: 2.5,
                py: 2.25,
                height: '100%',
                border: `1px solid ${hexToRGBA(stageColor(stage.id, theme), 0.28)}`,
                background: `linear-gradient(180deg, ${hexToRGBA(stageColor(stage.id, theme), 0.16)} 0%, ${hexToRGBA(
                  stageColor(stage.id, theme),
                  0.04
                )} 100%)`
              }}
            >
              <Typography variant='caption' sx={{ fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                {stage.label}
              </Typography>
              <Typography variant='h4' sx={{ mt: 0.5, mb: 0.25, lineHeight: 1.1 }}>
                {stage.count}
              </Typography>
              <Typography variant='body2' color='text.secondary'>
                {formatCompact(stage.value)}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default PipelinePulse
