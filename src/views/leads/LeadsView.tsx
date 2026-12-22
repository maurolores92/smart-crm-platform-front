import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import Icon from 'src/@core/components/icon'
import ActionsMenu from 'src/components/ActionsMenu'
import ConfirmDialog from 'src/components/ConfirmDialog'
import DataTable, { type TableColumn } from 'src/components/DataTable'
import OptionChip from 'src/components/OptionChip'
import PageHeader from 'src/components/PageHeader'
import QueryError from 'src/components/QueryError'
import SearchField from 'src/components/SearchField'
import SelectFilter from 'src/components/SelectFilter'
import { usePagedList } from 'src/hooks/usePagedList'
import { useToastMutation } from 'src/hooks/useToastMutation'
import { formatDate } from 'src/lib/dates'
import { findOption, LEAD_STATUSES, PRIORITIES } from 'src/lib/labels'
import { getFullName } from 'src/lib/people'
import { leadsApi, type LeadFilters } from 'src/services/api'
import type { Lead } from 'src/types'
import LeadDialog from './LeadDialog'
import LeadDrawer from './LeadDrawer'

type DialogState = { type: 'create' } | { type: 'view' | 'edit' | 'delete'; lead: Lead }

const FILTERS: LeadFilters = { search: '', status: '', priority: '' }

const LeadsView = () => {
  const [dialog, setDialog] = useState<DialogState | null>(null)
  const { rows, error, refetch, filters, setFilters, pagination } = usePagedList({
    key: 'leads',
    fetch: leadsApi.list,
    filters: FILTERS
  })
  const closeDialog = () => setDialog(null)
  const remove = useToastMutation({
    mutationFn: leadsApi.remove,
    onSuccess: closeDialog,
    successMessage: 'Lead eliminado',
    errorMessage: 'No se pudo eliminar el lead'
  })

  const columns: TableColumn<Lead>[] = [
    {
      header: 'Lead',
      render: lead => (
        <>
          <Link
            component='button'
            onClick={() => setDialog({ type: 'view', lead })}
            sx={{ fontWeight: 500, textAlign: 'left', color: 'text.primary' }}
          >
            {lead.name}
          </Link>
          <Typography variant='body2' sx={{ color: 'text.secondary' }}>
            {lead.company}
          </Typography>
        </>
      )
    },
    {
      header: 'Contacto',
      render: lead => (
        <>
          <Typography variant='body2'>{lead.email}</Typography>
          <Typography variant='body2' sx={{ color: 'text.secondary' }}>
            {lead.phone || 'Sin teléfono'}
          </Typography>
        </>
      )
    },
    { header: 'Etapa', render: lead => <OptionChip option={findOption(LEAD_STATUSES, lead.status)} /> },
    { header: 'Prioridad', render: lead => <OptionChip option={findOption(PRIORITIES, lead.priority)} /> },
    { header: 'Responsable', render: lead => (lead.assignedUser ? getFullName(lead.assignedUser) : 'Sin asignar') },
    { header: 'Creado', render: lead => formatDate(lead.createdAt) },
    {
      header: 'Acciones',
      align: 'right',
      render: lead => (
        <ActionsMenu
          label={`Acciones de ${lead.name}`}
          actions={[
            { label: 'Ver ficha', icon: 'tabler:eye', onClick: () => setDialog({ type: 'view', lead }) },
            { label: 'Editar', icon: 'tabler:pencil', onClick: () => setDialog({ type: 'edit', lead }) },
            {
              label: 'Eliminar',
              icon: 'tabler:trash',
              onClick: () => setDialog({ type: 'delete', lead }),
              danger: true
            }
          ]}
        />
      )
    }
  ]

  if (error) return <QueryError error={error} onRetry={refetch} />

  return (
    <>
      <PageHeader
        title='Leads'
        subtitle='Contactos y empresas interesadas, con su etapa y su responsable.'
        actions={
          <Button
            variant='contained'
            startIcon={<Icon icon='tabler:plus' />}
            onClick={() => setDialog({ type: 'create' })}
          >
            Nuevo lead
          </Button>
        }
      />
      <DataTable
        label='Leads'
        rows={rows}
        columns={columns}
        pagination={pagination}
        emptyText='No hay leads para mostrar.'
        filters={
          <>
            <SearchField label='Buscar por nombre, empresa o email' onSearch={search => setFilters({ search })} />
            <SelectFilter
              label='Etapa'
              allLabel='Todas las etapas'
              value={filters.status}
              options={LEAD_STATUSES}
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

      {dialog?.type === 'view' && (
        <LeadDrawer
          lead={dialog.lead}
          onEdit={() => setDialog({ type: 'edit', lead: dialog.lead })}
          onClose={closeDialog}
        />
      )}
      {dialog?.type === 'create' && <LeadDialog onClose={closeDialog} />}
      {dialog?.type === 'edit' && <LeadDialog lead={dialog.lead} onClose={closeDialog} />}
      {dialog?.type === 'delete' && (
        <ConfirmDialog
          title='¿Eliminar el lead?'
          description={`Vas a eliminar a "${dialog.lead.name}" de ${dialog.lead.company}. No se puede deshacer.`}
          confirmLabel='Eliminar'
          loading={remove.isPending}
          onConfirm={() => remove.mutate(dialog.lead.id)}
          onClose={closeDialog}
        />
      )}
    </>
  )
}

export default LeadsView
