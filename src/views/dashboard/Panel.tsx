import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import Link from 'next/link'
import type { ReactNode } from 'react'

type Props = {
  title: string
  /** Página con la lista completa. */
  href?: string
  /** Si viene un texto, reemplaza al contenido. */
  emptyText?: string | false
  fullWidth?: boolean
  children: ReactNode
}

const Panel = ({ title, href, emptyText, fullWidth, children }: Props) => (
  <Card sx={{ p: 5, gridColumn: fullWidth ? { md: '1 / -1' } : undefined }}>
    <Box sx={{ mb: 5, minHeight: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Typography variant='h6' component='h2'>
        {title}
      </Typography>
      {href && (
        <Button component={Link} href={href} size='small' aria-label={`Ver todo: ${title}`}>
          Ver todo
        </Button>
      )}
    </Box>
    {emptyText ? <Typography sx={{ color: 'text.secondary' }}>{emptyText}</Typography> : children}
  </Card>
)

export default Panel
