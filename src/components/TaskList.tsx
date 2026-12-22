import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import OptionChip from 'src/components/OptionChip'
import { formatDay, toDay } from 'src/lib/dates'
import { isOverdue } from 'src/lib/dashboard'
import { findOption, TASK_STATUSES } from 'src/lib/labels'
import type { Task } from 'src/types'

/** Tareas resumidas en una lista, con el vencimiento en rojo si ya pasó. */
const TaskList = ({ tasks, label }: { tasks: Task[]; label: string }) => {
  const today = toDay(new Date())

  return (
    <Box component='ul' aria-label={label} sx={{ m: 0, p: 0, display: 'grid', gap: 4, listStyle: 'none' }}>
      {tasks.map(task => (
        <Box key={task.id} component='li' sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography sx={{ fontWeight: 500, overflowWrap: 'anywhere' }}>{task.title}</Typography>
            <Typography variant='body2' sx={{ color: isOverdue(task, today) ? 'error.main' : 'text.secondary' }}>
              {task.dueDate
                ? `${isOverdue(task, today) ? 'Venció' : 'Vence'} el ${formatDay(task.dueDate)}`
                : 'Sin vencimiento'}
            </Typography>
          </Box>
          <OptionChip option={findOption(TASK_STATUSES, task.status)} />
        </Box>
      ))}
    </Box>
  )
}

export default TaskList
