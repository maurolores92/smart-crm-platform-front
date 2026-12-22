import Skeleton from '@mui/material/Skeleton'
import Typography from '@mui/material/Typography'
import { useQuery } from '@tanstack/react-query'
import QueryError from 'src/components/QueryError'
import TaskList from 'src/components/TaskList'
import { leadTasksQuery } from 'src/queries'

const LeadTasks = ({ leadId }: { leadId: number }) => {
  const { data, error, refetch } = useQuery(leadTasksQuery(leadId))

  if (error) return <QueryError error={error} onRetry={refetch} />
  if (!data) return <Skeleton height={80} />
  if (!data.length) {
    return <Typography sx={{ color: 'text.secondary' }}>Este lead no tiene tareas asociadas.</Typography>
  }

  return <TaskList tasks={data} label='Tareas del lead' />
}

export default LeadTasks
