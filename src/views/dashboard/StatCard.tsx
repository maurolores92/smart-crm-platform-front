import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import Icon from 'src/@core/components/icon'

type Props = { icon: string; label: string; value: number | string; alert?: boolean }

const StatCard = ({ icon, label, value, alert = false }: Props) => (
  <Card sx={{ p: { xs: 4, sm: 5 }, display: 'flex', alignItems: 'center', gap: 4 }}>
    <Box
      sx={{
        p: 2.5,
        borderRadius: 1,
        bgcolor: 'action.selected',
        color: alert ? 'error.main' : 'primary.main',
        display: { xs: 'none', sm: 'flex' }
      }}
    >
      <Icon icon={icon} />
    </Box>
    <div>
      <Typography variant='h4' component='p'>
        {value}
      </Typography>
      <Typography variant='body2' sx={{ color: 'text.secondary' }}>
        {label}
      </Typography>
    </div>
  </Card>
)

export default StatCard
