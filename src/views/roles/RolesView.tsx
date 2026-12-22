import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import Icon from 'src/@core/components/icon'
import ActionsMenu from 'src/components/ActionsMenu'
import ConfirmDialog from 'src/components/ConfirmDialog'
import DataTable, { type TableColumn } from 'src/components/DataTable'
import PageHeader from 'src/components/PageHeader'
import QueryError from 'src/components/QueryError'
import RoleChip from 'src/components/RoleChip'
import { useToastMutation } from 'src/hooks/useToastMutation'
import { rolesQuery } from 'src/queries'
import { rolesApi } from 'src/services/api'
import type { Role } from 'src/types'
import RoleDialog from './RoleDialog'

type DialogState = { type: 'create' } | { type: 'edit' | 'delete'; role: Role }

const RolesView = () => {
  const [dialog, setDialog] = useState<DialogState | null>(null)
  const { data: roles, error, refetch } = useQuery(rolesQuery)
  const closeDialog = () => setDialog(null)
  const remove = useToastMutation({
    mutationFn: rolesApi.remove,
    onSuccess: closeDialog,
    successMessage: 'Rol eliminado',
    errorMessage: 'No se pudo eliminar el rol'
  })

  const columns: TableColumn<Role>[] = [
    { header: 'Rol', render: role => <RoleChip role={role} /> },
    { header: 'Nombre interno', render: ({ slug }) => slug },
    {
      header: 'Origen',
      render: ({ userId }) => <Chip size='small' label={userId === null ? 'Del sistema' : 'Creado por vos'} />
    },
    {
      header: 'Acciones',
      align: 'right',
      render: role =>
        role.userId !== null && (
          <ActionsMenu
            label={`Acciones de ${role.name}`}
            actions={[
              { label: 'Editar', icon: 'tabler:pencil', onClick: () => setDialog({ type: 'edit', role }) },
              {
                label: 'Eliminar',
                icon: 'tabler:trash',
                onClick: () => setDialog({ type: 'delete', role }),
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
        title='Roles'
        subtitle='Los del sistema no se modifican. Los que creás sirven para organizar a tus usuarios.'
        actions={
          <Button
            variant='contained'
            startIcon={<Icon icon='tabler:plus' />}
            onClick={() => setDialog({ type: 'create' })}
          >
            Nuevo rol
          </Button>
        }
      />
      <DataTable label='Roles' rows={roles} columns={columns} emptyText='No hay roles para mostrar.' />

      {dialog?.type === 'create' && <RoleDialog onClose={closeDialog} />}
      {dialog?.type === 'edit' && <RoleDialog role={dialog.role} onClose={closeDialog} />}
      {dialog?.type === 'delete' && (
        <ConfirmDialog
          title='¿Eliminar el rol?'
          description={`Vas a eliminar "${dialog.role.name}". No se puede deshacer.`}
          confirmLabel='Eliminar'
          loading={remove.isPending}
          onConfirm={() => remove.mutate(dialog.role.id)}
          onClose={closeDialog}
        />
      )}
    </>
  )
}

export default RolesView
