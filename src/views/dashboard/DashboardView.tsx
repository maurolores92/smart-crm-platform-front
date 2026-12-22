import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Skeleton from '@mui/material/Skeleton'
import Typography from '@mui/material/Typography'
import { useQuery } from '@tanstack/react-query'
import Link from 'next/link'
import Icon from 'src/@core/components/icon'
import ActivityList from 'src/components/ActivityList'
import PageHeader from 'src/components/PageHeader'
import QueryError from 'src/components/QueryError'
import TaskList from 'src/components/TaskList'
import { useAuth } from 'src/context/AuthContext'
import { summarize } from 'src/lib/dashboard'
import { greetingFor } from 'src/lib/dates'
import { findOption, LEAD_STATUSES } from 'src/lib/labels'
import { allLeadsQuery, allTasksQuery, latestActivitiesQuery } from 'src/queries'
import MonthlyLeads from './MonthlyLeads'
import Panel from './Panel'
import StageDistribution from './StageDistribution'
import StatCard from './StatCard'

const DashboardView = () => {
  const { user } = useAuth()
  const leads = useQuery(allLeadsQuery)
  const tasks = useQuery(allTasksQuery)
  const activities = useQuery(latestActivitiesQuery)

  const error = leads.error ?? tasks.error ?? activities.error
  if (error) {
    return (
      <QueryError error={error} onRetry={() => Promise.all([leads.refetch(), tasks.refetch(), activities.refetch()])} />
    )
  }
  if (!leads.data || !tasks.data || !activities.data) {
    return <Skeleton variant='rounded' height={480} aria-label='Cargando el panel' />
  }

  const now = new Date()
  const summary = summarize(leads.data, tasks.data, now)

  return (
    <>
      <PageHeader
        title={`${greetingFor(now)}, ${user?.name}`}
        subtitle='Así vienen tus oportunidades y tus pendientes.'
        actions={
          <Button
            component={Link}
            href='/pipeline'
            variant='contained'
            startIcon={<Icon icon='tabler:layout-kanban' />}
          >
            Ver pipeline
          </Button>
        }
      />
      <Box
        sx={{
          mb: 6,
          display: 'grid',
          gap: 6,
          gridTemplateColumns: { xs: '1fr 1fr', lg: 'repeat(4, 1fr)' }
        }}
      >
        <StatCard icon='tabler:address-book' label='Leads abiertos' value={summary.openLeads} />
        <StatCard icon='tabler:circle-check' label='Leads cerrados' value={`${summary.closedRate}%`} />
        <StatCard icon='tabler:checklist' label='Tareas pendientes' value={summary.pendingTasks} />
        <StatCard
          icon='tabler:alert-triangle'
          label='Tareas vencidas'
          value={summary.overdueTasks}
          alert={summary.overdueTasks > 0}
        />
      </Box>
      <Box sx={{ display: 'grid', gap: 6, gridTemplateColumns: { md: '1fr 1fr' } }}>
        <Panel title='Leads por etapa'>
          <StageDistribution byStatus={summary.byStatus} />
        </Panel>
        <Panel title='Leads nuevos por mes'>
          <MonthlyLeads months={summary.months} />
        </Panel>
        <Panel
          title='Prioridad alta'
          href='/leads'
          emptyText={!summary.priorityLeads.length && 'No hay leads urgentes.'}
        >
          <Box component='ul' sx={{ m: 0, p: 0, display: 'grid', gap: 4, listStyle: 'none' }}>
            {summary.priorityLeads.map(lead => (
              <Box key={lead.id} component='li'>
                <Typography sx={{ fontWeight: 500 }}>{lead.name}</Typography>
                <Typography variant='body2' sx={{ color: 'text.secondary' }}>
                  {lead.company} · {findOption(LEAD_STATUSES, lead.status).label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Panel>
        <Panel
          title='Próximos vencimientos'
          href='/tasks'
          emptyText={!summary.nextTasks.length && 'No hay tareas con vencimiento.'}
        >
          <TaskList tasks={summary.nextTasks} label='Próximos vencimientos' />
        </Panel>
        <Panel
          title='Última actividad'
          emptyText={!activities.data.length && 'Registrá llamadas, notas o reuniones desde la ficha de un lead.'}
          fullWidth
        >
          <ActivityList activities={activities.data} label='Última actividad' showLead />
        </Panel>
      </Box>
    </>
  )
}

export default DashboardView
