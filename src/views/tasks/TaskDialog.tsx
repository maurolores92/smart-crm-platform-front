import { zodResolver } from '@hookform/resolvers/zod'
import Box from '@mui/material/Box'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import FormDialog from 'src/components/FormDialog'
import FormField from 'src/components/FormField'
import SelectField from 'src/components/SelectField'
import { useAuth } from 'src/context/AuthContext'
import { useToastMutation } from 'src/hooks/useToastMutation'
import { getDay } from 'src/lib/dates'
import { PRIORITIES, TASK_STATUSES } from 'src/lib/labels'
import { getAssigneeOptions } from 'src/lib/people'
import { requiredText } from 'src/lib/schemas'
import { allLeadsQuery, usersQuery } from 'src/queries'
import { tasksApi, type TaskInput } from 'src/services/api'
import type { Task } from 'src/types'
import { z } from 'zod'

const schema = z.object({
  title: requiredText('Ingresá un título'),
  description: z.string().trim(),
  status: z.enum(['Pending', 'In Progress', 'Completed']),
  priority: z.enum(['Low', 'Medium', 'High']),
  dueDate: z.string(),
  assignedUserId: z.string(),
  leadId: z.string()
})

type Props = { task?: Task; onClose: () => void }

const TaskDialog = ({ task, onClose }: Props) => {
  const { user } = useAuth()
  const { data: users = [] } = useQuery(usersQuery)
  const { data: leads = task?.lead ? [task.lead] : [] } = useQuery(allLeadsQuery)
  const save = useToastMutation({
    mutationFn: (input: TaskInput) => (task ? tasksApi.update(task.id, input) : tasksApi.create(input)),
    onSuccess: onClose,
    successMessage: 'Tarea guardada',
    errorMessage: 'No se pudo guardar la tarea'
  })
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: task?.title ?? '',
      description: task?.description ?? '',
      status: task?.status ?? 'Pending',
      priority: task?.priority ?? 'Medium',
      dueDate: task?.dueDate ? getDay(task.dueDate) : '',
      assignedUserId: String(task?.assignedUser?.id ?? ''),
      leadId: String(task?.lead?.id ?? '')
    }
  })
  const onSubmit = handleSubmit(({ dueDate, assignedUserId, leadId, ...values }) =>
    save.mutate({
      ...values,
      dueDate: dueDate || null,
      assignedUserId: Number(assignedUserId) || null,
      leadId: Number(leadId) || null
    })
  )

  return (
    <FormDialog
      title={task ? 'Editar tarea' : 'Nueva tarea'}
      loading={save.isPending}
      onSubmit={onSubmit}
      onClose={onClose}
    >
      <FormField name='title' control={control} label='Título' />
      <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { sm: '1fr 1fr' } }}>
        <SelectField name='status' control={control} label='Estado' options={TASK_STATUSES} />
        <SelectField name='priority' control={control} label='Prioridad' options={PRIORITIES} />
        <FormField name='dueDate' control={control} label='Vencimiento' type='date' />
        <SelectField
          name='assignedUserId'
          control={control}
          label='Responsable'
          emptyLabel='Sin asignar'
          options={getAssigneeOptions(users, user, task?.assignedUser)}
        />
      </Box>
      <SelectField
        name='leadId'
        control={control}
        label='Lead'
        emptyLabel='Sin lead'
        options={leads.map(({ id, name, company }) => ({ value: id, label: `${name} · ${company}` }))}
      />
      <FormField name='description' control={control} label='Descripción' multiline minRows={3} />
    </FormDialog>
  )
}

export default TaskDialog
