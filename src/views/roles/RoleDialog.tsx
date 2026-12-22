import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import FormDialog from 'src/components/FormDialog'
import FormField from 'src/components/FormField'
import { useToastMutation } from 'src/hooks/useToastMutation'
import { toSlug } from 'src/lib/roles'
import { requiredText } from 'src/lib/schemas'
import { rolesApi, type RoleInput } from 'src/services/api'
import type { Role } from 'src/types'
import { z } from 'zod'
import ColorPicker, { DEFAULT_COLOR } from './ColorPicker'

const schema = z.object({
  name: requiredText('Ingresá el nombre').refine(name => toSlug(name), 'Usá al menos una letra o un número'),
  color: z.string()
})

type Props = { role?: Role; onClose: () => void }

const RoleDialog = ({ role, onClose }: Props) => {
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: role?.name ?? '', color: role?.color ?? DEFAULT_COLOR }
  })
  const save = useToastMutation({
    mutationFn: (input: RoleInput) => (role ? rolesApi.update(role.id, input) : rolesApi.create(input)),
    onSuccess: onClose,
    successMessage: 'Rol guardado',
    errorMessage: 'No se pudo guardar el rol'
  })

  return (
    <FormDialog
      title={role ? 'Editar rol' : 'Nuevo rol'}
      maxWidth='xs'
      loading={save.isPending}
      onSubmit={handleSubmit(values => save.mutate({ ...values, slug: toSlug(values.name) }))}
      onClose={onClose}
    >
      <FormField name='name' control={control} label='Nombre' />
      <Controller
        name='color'
        control={control}
        render={({ field }) => <ColorPicker value={field.value} onChange={field.onChange} />}
      />
    </FormDialog>
  )
}

export default RoleDialog
