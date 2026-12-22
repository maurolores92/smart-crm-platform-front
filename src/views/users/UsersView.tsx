import Button from '@mui/material/Button'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import Icon from 'src/@core/components/icon'
import ActionsMenu from 'src/components/ActionsMenu'
import ConfirmDialog from 'src/components/ConfirmDialog'
import DataTable, { type TableColumn } from 'src/components/DataTable'
import PageHeader from 'src/components/PageHeader'
import PersonCell from 'src/components/PersonCell'
import QueryError from 'src/components/QueryError'
import RoleChip from 'src/components/RoleChip'
import { useToastMutation } from 'src/hooks/useToastMutation'
import { getFullName } from 'src/lib/people'
import { usersQuery } from 'src/queries'
import { usersApi } from 'src/services/api'
import type { User } from 'src/types'
import UserDialog from './UserDialog'

type DialogState = { type: 'create' } | { type: 'edit' | 'delete'; user: User }

const UsersView = () => {
  const [dialog, setDialog] = useState<DialogState | null>(null)
  const { data: users, error, refetch } = useQuery(usersQuery)
  const closeDialog = () => setDialog(null)
  const remove = useToastMutation({
    mutationFn: usersApi.remove,
    onSuccess: closeDialog,
    successMessage: 'Usuario eliminado',
    errorMessage: 'No se pudo eliminar el usuario'
  })

  const columns: TableColumn<User>[] = [
    {
      header: 'Usuario',
      render: user => <PersonCell id={user.id} name={getFullName(user)} secondary={user.email} />
    },
    { header: 'Rol', render: ({ role }) => (role ? <RoleChip role={role} /> : 'Sin rol') },
    { header: 'Administra usuarios', render: ({ isAdmin }) => (isAdmin ? 'Sí' : 'No') },
    {
      header: 'Acciones',
      align: 'right',
      render: user => (
        <ActionsMenu
          label={`Acciones de ${getFullName(user)}`}
          actions={[
            { label: 'Editar', icon: 'tabler:pencil', onClick: () => setDialog({ type: 'edit', user }) },
            {
              label: 'Eliminar',
              icon: 'tabler:trash',
              onClick: () => setDialog({ type: 'delete', user }),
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
        title='Usuarios'
        subtitle='Personas que creaste para que trabajen en el CRM.'
        actions={
          <Button
            variant='contained'
            startIcon={<Icon icon='tabler:plus' />}
            onClick={() => setDialog({ type: 'create' })}
          >
            Nuevo usuario
          </Button>
        }
      />
      <DataTable label='Usuarios' rows={users} columns={columns} emptyText='Todavía no creaste usuarios.' />

      {dialog?.type === 'create' && <UserDialog onClose={closeDialog} />}
      {dialog?.type === 'edit' && <UserDialog user={dialog.user} onClose={closeDialog} />}
      {dialog?.type === 'delete' && (
        <ConfirmDialog
          title='¿Eliminar el usuario?'
          description={`Vas a eliminar a ${getFullName(dialog.user)}. No se puede deshacer.`}
          confirmLabel='Eliminar'
          loading={remove.isPending}
          onConfirm={() => remove.mutate(dialog.user.id)}
          onClose={closeDialog}
        />
      )}
    </>
  )
}

export default UsersView
