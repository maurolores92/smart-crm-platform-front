import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { ApexOptions } from 'apexcharts'
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Typography
} from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import Icon from 'src/@core/components/icon'
import ReactApexcharts from 'src/@core/components/react-apexcharts'
import { useAuth } from 'src/hooks/useAuth'
import { hexToRGBA } from 'src/@core/utils/hex-to-rgba'
import PipelinePulse from './PipelinePulse'
import { formatCompact, formatCurrency, greetingFor } from './format'
import {
  hotLeads,
  kpis,
  monthlySeries,
  recentActivity,
  statusLabels,
  team,
  upcomingTasks
} from './demoData'

const statusChipColor: Record<string, 'info' | 'warning' | 'primary' | 'secondary' | 'success'> = {
  New: 'info',
  Contacted: 'warning',
  Proposal: 'primary',
  Negotiation: 'secondary',
  Closed: 'success'
}

const priorityColor: Record<string, 'error' | 'warning' | 'success'> = {
  High: 'error',
  Medium: 'warning',
  Low: 'success'
}

const CrmDashboard = () => {
  const theme = useTheme()
  const { user } = useAuth()
  const firstName = user?.name?.split(' ')[0] || 'equipo'
  const [hello, setHello] = useState('Hola')

  useEffect(() => {
    setHello(greetingFor(new Date()))
  }, [])

  const areaOptions = useMemo<ApexOptions>(
    () => ({
      chart: {
        parentHeightOffset: 0,
        toolbar: { show: false },
        sparkline: { enabled: false }
      },
      legend: {
        show: true,
        position: 'top',
        horizontalAlign: 'right',
        labels: { colors: theme.palette.text.secondary },
        markers: { offsetX: -3 },
        itemMargin: { horizontal: 10 }
      },
      dataLabels: { enabled: false },
      stroke: { width: 3, curve: 'smooth' },
      colors: [theme.palette.primary.main, theme.palette.success.main],
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.35,
          opacityTo: 0.05,
          stops: [0, 90, 100]
        }
      },
      grid: {
        borderColor: theme.palette.divider,
        strokeDashArray: 6,
        xaxis: { lines: { show: false } }
      },
      xaxis: {
        categories: monthlySeries.months,
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: { style: { colors: theme.palette.text.disabled } }
      },
      yaxis: {
        labels: { style: { colors: theme.palette.text.disabled } }
      },
      tooltip: { shared: true, intersect: false }
    }),
    [theme]
  )

  const donutOptions = useMemo<ApexOptions>(
    () => ({
      labels: ['Nuevo', 'Contactado', 'Propuesta', 'Negociación', 'Cerrado'],
      colors: [
        theme.palette.info.main,
        theme.palette.warning.main,
        theme.palette.primary.main,
        theme.palette.secondary.light,
        theme.palette.success.main
      ],
      stroke: { width: 0 },
      legend: { show: false },
      dataLabels: { enabled: false },
      plotOptions: {
        pie: {
          donut: {
            size: '72%',
            labels: {
              show: true,
              name: { fontSize: '13px', color: theme.palette.text.secondary },
              value: {
                fontSize: '22px',
                fontWeight: 600,
                color: theme.palette.text.primary,
                formatter: val => `${val}`
              },
              total: {
                show: true,
                label: 'Win rate',
                formatter: () => `${kpis.winRate}%`,
                color: theme.palette.text.secondary
              }
            }
          }
        }
      }
    }),
    [theme]
  )

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Card
          sx={{
            overflow: 'hidden',
            backgroundImage: `linear-gradient(120deg, ${hexToRGBA(theme.palette.primary.main, 0.16)} 0%, ${alpha(
              theme.palette.background.paper,
              0
            )} 48%)`
          }}
        >
          <CardContent sx={{ p: { xs: 5, md: 6 } }}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'flex-start', md: 'center' },
                gap: 4,
                mb: 6
              }}
            >
              <Box>
                <Typography variant='h4' sx={{ mb: 1, fontWeight: 700 }}>
                  {hello}, {firstName}
                </Typography>
                <Typography variant='body1' color='text.secondary' sx={{ maxWidth: 560 }}>
                  Hoy el equipo tiene {kpis.meetingsToday} reuniones y {kpis.overdueTasks} tareas atrasadas. El
                  pipeline está sano: hay margen para cerrar antes de fin de mes.
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                <Button component={Link} href='/leads' variant='contained' startIcon={<Icon icon='tabler:user-plus' />}>
                  Nuevo lead
                </Button>
                <Button component={Link} href='/pipeline' variant='tonal' color='secondary'>
                  Ver pipeline
                </Button>
                <Button component={Link} href='/tasks' variant='outlined'>
                  Tareas
                </Button>
              </Box>
            </Box>

            <Grid container spacing={4} sx={{ mb: 6 }}>
              {[
                { label: 'Leads activos', value: String(kpis.activeLeads), hint: '+12 esta semana', icon: 'tabler:users' },
                { label: 'Valor en pipeline', value: formatCompact(kpis.pipelineValue), hint: 'Ciclo medio 21 días', icon: 'tabler:currency-dollar' },
                { label: 'Tasa de cierre', value: `${kpis.winRate}%`, hint: '+2.1 vs mes anterior', icon: 'tabler:chart-arrows-vertical' },
                { label: 'Tareas vencidas', value: String(kpis.overdueTasks), hint: 'Requiere seguimiento', icon: 'tabler:alert-triangle' }
              ].map(item => (
                <Grid item xs={12} sm={6} lg={3} key={item.label}>
                  <Box
                    sx={{
                      display: 'flex',
                      gap: 3,
                      alignItems: 'center',
                      p: 3.5,
                      borderRadius: 1.5,
                      border: theme => `1px solid ${theme.palette.divider}`,
                      bgcolor: theme => hexToRGBA(theme.palette.background.paper, 0.55)
                    }}
                  >
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        display: 'grid',
                        placeItems: 'center',
                        borderRadius: 1.25,
                        color: 'primary.main',
                        bgcolor: theme => hexToRGBA(theme.palette.primary.main, 0.16)
                      }}
                    >
                      <Icon icon={item.icon} fontSize='1.4rem' />
                    </Box>
                    <Box>
                      <Typography variant='caption' color='text.secondary'>
                        {item.label}
                      </Typography>
                      <Typography variant='h5' sx={{ lineHeight: 1.2 }}>
                        {item.value}
                      </Typography>
                      <Typography variant='caption' color='text.disabled'>
                        {item.hint}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <PipelinePulse />
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} lg={8}>
        <Card sx={{ height: '100%' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
              <Box>
                <Typography variant='h6'>Entrada vs cierre</Typography>
                <Typography variant='body2' color='text.secondary'>
                  Leads nuevos contra oportunidades ganadas · últimos 6 meses
                </Typography>
              </Box>
              <Chip size='small' color='success' label='+27% cierres' variant='outlined' />
            </Box>
            <ReactApexcharts
              type='area'
              height={320}
              options={areaOptions}
              series={[
                { name: 'Leads nuevos', data: monthlySeries.leads },
                { name: 'Cerrados', data: monthlySeries.closed }
              ]}
            />
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} lg={4}>
        <Card sx={{ height: '100%' }}>
          <CardContent>
            <Typography variant='h6'>Composición de la cartera</Typography>
            <Typography variant='body2' color='text.secondary' sx={{ mb: 2 }}>
              Distribución por etapa
            </Typography>
            <ReactApexcharts type='donut' height={260} options={donutOptions} series={[42, 31, 18, 11, 9]} />
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 1 }}>
              {['Nuevo', 'Contactado', 'Propuesta', 'Negociación', 'Cerrado'].map(label => (
                <Chip key={label} size='small' label={label} variant='outlined' />
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} lg={7}>
        <Card sx={{ height: '100%' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
              <Box>
                <Typography variant='h6'>Oportunidades calientes</Typography>
                <Typography variant='body2' color='text.secondary'>
                  Las que más pesan en el cierre del mes
                </Typography>
              </Box>
              <Button component={Link} href='/pipeline' size='small'>
                Abrir tablero
              </Button>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {hotLeads.map(lead => (
                <Box
                  key={lead.id}
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    justifyContent: 'space-between',
                    gap: 2,
                    p: 3,
                    borderRadius: 1.5,
                    border: theme => `1px solid ${theme.palette.divider}`
                  }}
                >
                  <Box sx={{ display: 'flex', gap: 3, minWidth: 0 }}>
                    <Avatar sx={{ bgcolor: hexToRGBA(theme.palette.primary.main, 0.16), color: 'primary.main' }}>
                      {lead.company.slice(0, 1)}
                    </Avatar>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography sx={{ fontWeight: 600 }}>{lead.company}</Typography>
                      <Typography variant='body2' color='text.secondary'>
                        {lead.name} · {lead.owner}
                      </Typography>
                      <Typography variant='body2' color='text.disabled'>
                        {lead.nextStep} · {lead.dueIn}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                    <Chip size='small' label={statusLabels[lead.status]} color={statusChipColor[lead.status]} variant='outlined' />
                    <Chip size='small' label={lead.priority === 'High' ? 'Alta' : 'Media'} color={priorityColor[lead.priority]} />
                    <Typography sx={{ fontWeight: 700, minWidth: 88, textAlign: { sm: 'right' } }}>
                      {formatCurrency(lead.value)}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} lg={5}>
        <Card sx={{ height: '100%' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
              <Box>
                <Typography variant='h6'>Próximas acciones</Typography>
                <Typography variant='body2' color='text.secondary'>
                  Lo que el comercial no puede dejar pasar
                </Typography>
              </Box>
              <Button component={Link} href='/tasks' size='small'>
                Ver todas
              </Button>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {upcomingTasks.map(task => (
                <Box key={task.id} sx={{ display: 'flex', gap: 3, alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      mt: 0.5,
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      flexShrink: 0,
                      bgcolor: task.overdue ? 'error.main' : 'primary.main'
                    }}
                  />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 600 }}>{task.title}</Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {task.lead}
                    </Typography>
                  </Box>
                  <Chip
                    size='small'
                    label={task.due}
                    color={task.overdue ? 'error' : 'default'}
                    variant={task.overdue ? 'filled' : 'outlined'}
                  />
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card sx={{ height: '100%' }}>
          <CardContent>
            <Typography variant='h6' sx={{ mb: 1 }}>
              Rendimiento del equipo
            </Typography>
            <Typography variant='body2' color='text.secondary' sx={{ mb: 4 }}>
              Cierres y cartera a cargo
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4.5 }}>
              {team.map(member => (
                <Box key={member.id}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5, gap: 2 }}>
                    <Box>
                      <Typography sx={{ fontWeight: 600 }}>{member.name}</Typography>
                      <Typography variant='caption' color='text.secondary'>
                        {member.role} · {member.closed} cierres
                      </Typography>
                    </Box>
                    <Typography variant='body2' sx={{ fontWeight: 600 }}>
                      {formatCompact(member.pipeline)}
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant='determinate'
                    value={Math.min(member.conversion * 3.5, 100)}
                    sx={{ height: 8, borderRadius: 5 }}
                  />
                  <Typography variant='caption' color='text.disabled'>
                    Conversión {member.conversion}%
                  </Typography>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card sx={{ height: '100%' }}>
          <CardContent>
            <Typography variant='h6' sx={{ mb: 1 }}>
              Actividad reciente
            </Typography>
            <Typography variant='body2' color='text.secondary' sx={{ mb: 4 }}>
              Lo último que pasó en la cuenta
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
              {recentActivity.map(item => (
                <Box key={item.id} sx={{ display: 'flex', gap: 3 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 1.25,
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                      color: `${item.color}.main`,
                      bgcolor: theme => hexToRGBA(theme.palette[item.color].main, 0.16)
                    }}
                  >
                    <Icon icon={item.icon} fontSize='1.2rem' />
                  </Box>
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography sx={{ fontWeight: 600 }}>{item.title}</Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {item.detail}
                    </Typography>
                  </Box>
                  <Typography variant='caption' color='text.disabled' sx={{ whiteSpace: 'nowrap' }}>
                    {item.time}
                  </Typography>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default CrmDashboard
