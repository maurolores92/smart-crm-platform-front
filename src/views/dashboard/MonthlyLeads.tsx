import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

const MonthlyLeads = ({ months }: { months: { label: string; count: number }[] }) => {
  const max = Math.max(1, ...months.map(({ count }) => count))

  return (
    <Box
      component='ol'
      sx={{ m: 0, p: 0, height: 216, display: 'flex', alignItems: 'flex-end', gap: 3, listStyle: 'none' }}
    >
      {months.map(({ label, count }) => (
        <Box
          key={label}
          component='li'
          sx={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', textAlign: 'center' }}
        >
          <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
            <Typography variant='body2' sx={{ fontWeight: 600 }}>
              {count}
            </Typography>
            <Box
              sx={{
                mx: 'auto',
                mt: 1,
                width: '100%',
                maxWidth: 40,
                minHeight: 2,
                height: `${(count / max) * 80}%`,
                borderRadius: '4px 4px 0 0',
                bgcolor: 'primary.main'
              }}
            />
          </Box>
          <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
            {label}
          </Typography>
        </Box>
      ))}
    </Box>
  )
}

export default MonthlyLeads
