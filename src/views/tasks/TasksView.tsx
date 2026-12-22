import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import Icon from 'src/@core/components/icon'
import ActionsMenu, { type MenuAction } from 'src/components/ActionsMenu'
import ConfirmDialog from 'src/components/ConfirmDialog'
import DataTable, { type TableColumn } from 'src/components/DataTable'
import OptionChip from 'src/components/OptionChip'
import PageHeader from 'src/components/PageHeader'
import QueryError from 'src/components/QueryError'
import SearchField from 'src/components/SearchField'
import SelectFilter from 'src/components/SelectFilter'
import { usePagedList } from 'src/hooks/usePagedList'
import { useToastMutation } from 'src/hooks/useToastMutation'
import { isOverdue } from 'src/lib/dashboard'
import { formatDay, toDay } from 'src/lib/dates'
import { findOption, PRIORITIES, TASK_STATUSES } from 'src/lib/labels'
import { getFullName } from 'src/lib/people'
import { tasksApi, type TaskFilters } from 'src/services/api'
import type { Task } from 'src/types'
import TaskDialog from './TaskDialog'

type DialogState = { type: 'create' } | { type: 'edit' | 'delete'; task: Task }

const FILTERS: TaskFilters = { search: '', status: '', priority: '' }

const TasksView = () => {
  const [dialog, setDialog] = useState<DialogState | null>(null)
  const { rows, error, refetch, filters, setFilters, pagination } = usePagedList({
    key: 'tasks',
    fetch: tasksApi.list,
    filters: FILTERS
  })
  const closeDialog = () => setDialog(null)
  const complete = useToastMutation({
    mutationFn: (id: number) => tasksApi.update(id, { status: 'Completed' }),
    successMessage: 'Tarea completada',
    errorMessage: 'No se pudo completar la tarea'
  })
  const remove = useToastMutation({
    mutationFn: tasksApi.remove,
    onSuccess: closeDialog,
    successMessage: 'Tarea eliminada',
    errorMessage: 'No se pudo eliminar la tarea'
  })
  const today = toDay(new Date())

  const getActions = (task: Task): MenuAction[] => {
    const actions: MenuAction[] = [
      { label: 'Editar', icon: 'tabler:pencil', onClick: () => setDialog({ type: 'edit', task }) },
      { label: 'Eliminar', icon: 'tabler:trash', onClick: () => setDialog({ type: 'delete', task }), danger: true }
    ]
    if (task.status === 'Completed') return actions

    return [{ label: 'Completar', icon: 'tabler:check', onClick: () => complete.mutate(task.id) }, ...actions]
  }

  const columns: TableColumn<Task>[] = [
    {
      header: 'Tarea',
      render: task => (
        <>
          <Typography sx={{ fontWeight: 500 }}>{task.title}</Typography>
          {task.description && (
            <Typography variant='body2' noWrap sx={{ maxWidth: 320, color: 'text.secondary' }}>
              {task.description}
            </Typography>
          )}
        </>
      )
    },
    {
      header: 'Lead',
      render: ({ lead }) =>
        lead ? (
          <>
            <Typography>{lead.name}</Typography>
            <Typography variant='body2' sx={{ color: 'text.secondary' }}>
              {lead.company}
            </Typography>
          </>
        ) : (
          'Sin lead'
        )
    },
    { header: 'Responsable', render: task => (task.assignedUser ? getFullName(task.assignedUser) : 'Sin asignar') },
    { header: 'Prioridad', render: task => <OptionChip option={findOption(PRIORITIES, task.priority)} /> },
    { header: 'Estado', render: task => <OptionChip option={findOption(TASK_STATUSES, task.status)} /> },
    {
      header: 'Vence',
      render: task => (
        <Typography component='span' sx={isOverdue(task, today) ? { color: 'error.main', fontWeight: 500 } : undefined}>
          {task.dueDate ? formatDay(task.dueDate) : 'Sin fecha'}
        </Typography>
      )
    },
    {
      header: 'Acciones',
      align: 'right',
      render: task => <ActionsMenu label={`Acciones de ${task.title}`} actions={getActions(task)} />
    }
  ]

  if (error) return <QueryError error={error} onRetry={refetch} />

  return (
    <>
      <PageHeader
        title='Tareas'
        subtitle='Pendientes del equipo, con su vencimiento y el lead al que corresponden.'
        actions={
          <Button
            variant='contained'
            startIcon={<Icon icon='tabler:plus' />}
            onClick={() => setDialog({ type: 'create' })}
          >
            Nueva tarea
          </Button>
        }
      />
      <DataTable
        label='Tareas'
        rows={rows}
        columns={columns}
        pagination={pagination}
        emptyText='No hay tareas para mostrar.'
        filters={
          <>
            <SearchField label='Buscar por título' onSearch={search => setFilters({ search })} />
            <SelectFilter
              label='Estado'
              allLabel='Todos los estados'
              value={filters.status}
              options={TASK_STATUSES}
              onChange={status => setFilters({ status })}
            />
            <SelectFilter
              label='Prioridad'
              allLabel='Todas las prioridades'
              value={filters.priority}
              options={PRIORITIES}
              onChange={priority => setFilters({ priority })}
            />
          </>
        }
      />

      {dialog?.type === 'create' && <TaskDialog onClose={closeDialog} />}
      {dialog?.type === 'edit' && <TaskDialog task={dialog.task} onClose={closeDialog} />}
      {dialog?.type === 'delete' && (
        <ConfirmDialog
          title='¿Eliminar la tarea?'
          description={`Vas a eliminar "${dialog.task.title}". No se puede deshacer.`}
          confirmLabel='Eliminar'
          loading={remove.isPending}
          onConfirm={() => remove.mutate(dialog.task.id)}
          onClose={closeDialog}
        />
      )}
    </>
  )
}

export default TasksView
