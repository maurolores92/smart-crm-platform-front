import { zodResolver } from '@hookform/resolvers/zod'
import Box from '@mui/material/Box'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import FormDialog from 'src/components/FormDialog'
import FormField from 'src/components/FormField'
import SelectField from 'src/components/SelectField'
import { useToastMutation } from 'src/hooks/useToastMutation'
import { email, newPassword, requiredText } from 'src/lib/schemas'
import { rolesQuery } from 'src/queries'
import { usersApi } from 'src/services/api'
import type { User } from 'src/types'
import PasswordField from 'src/views/auth/PasswordField'
import { z } from 'zod'

const createSchema = z.object({
  name: requiredText('Ingresá el nombre'),
  lastName: requiredText('Ingresá el apellido'),
  email,
  roleId: z.string(),
  password: newPassword
})
/** Al editar no se cambia la contraseña. */
const editSchema = createSchema.extend({ password: z.string() })

type Props = { user?: User; onClose: () => void }

const UserDialog = ({ user, onClose }: Props) => {
  const { data: roles = user?.role ? [user.role] : [] } = useQuery(rolesQuery)
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(user ? editSchema : createSchema),
    defaultValues: {
      name: user?.name ?? '',
      lastName: user?.lastName ?? '',
      email: user?.email ?? '',
      roleId: String(user?.role?.id ?? ''),
      password: ''
    }
  })
  const save = useToastMutation({
    mutationFn: ({ password, roleId, ...values }: z.infer<typeof createSchema>) => {
      const input = { ...values, roleId: Number(roleId) || null }

      return user ? usersApi.update(user.id, input) : usersApi.create({ ...input, password })
    },
    onSuccess: onClose,
    successMessage: 'Usuario guardado',
    errorMessage: 'No se pudo guardar el usuario'
  })

  return (
    <FormDialog
      title={user ? 'Editar usuario' : 'Nuevo usuario'}
      loading={save.isPending}
      onSubmit={handleSubmit(values => save.mutate(values))}
      onClose={onClose}
    >
      <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { sm: '1fr 1fr' } }}>
        <FormField name='name' control={control} label='Nombre' />
        <FormField name='lastName' control={control} label='Apellido' />
      </Box>
      <FormField name='email' control={control} label='Email' type='email' />
      <SelectField
        name='roleId'
        control={control}
        label='Rol'
        emptyLabel='Sin rol'
        options={roles.map(({ id, name }) => ({ value: id, label: name }))}
      />
      {!user && (
        <PasswordField
          name='password'
          control={control}
          label='Contraseña'
          autoComplete='new-password'
          helperText='Entre 6 y 20 caracteres'
        />
      )}
    </FormDialog>
  )
}

export default UserDialog
