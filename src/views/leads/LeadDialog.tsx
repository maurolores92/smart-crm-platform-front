import { zodResolver } from '@hookform/resolvers/zod'
import Box from '@mui/material/Box'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import FormDialog from 'src/components/FormDialog'
import FormField from 'src/components/FormField'
import SelectField from 'src/components/SelectField'
import { useAuth } from 'src/context/AuthContext'
import { useToastMutation } from 'src/hooks/useToastMutation'
import { LEAD_STATUSES, PRIORITIES } from 'src/lib/labels'
import { getAssigneeOptions } from 'src/lib/people'
import { email, phone, requiredText } from 'src/lib/schemas'
import { usersQuery } from 'src/queries'
import { leadsApi, type LeadInput } from 'src/services/api'
import type { Lead } from 'src/types'
import { z } from 'zod'

const schema = z.object({
  name: requiredText('Ingresá el nombre'),
  company: requiredText('Ingresá la empresa'),
  email,
  phone,
  status: z.enum(['New', 'Contacted', 'Proposal', 'Negotiation', 'Closed']),
  priority: z.enum(['Low', 'Medium', 'High']),
  assignedUserId: z.string(),
  notes: z.string().trim()
})

type Props = { lead?: Lead; onClose: () => void }

const LeadDialog = ({ lead, onClose }: Props) => {
  const { user } = useAuth()
  const { data: users = [] } = useQuery(usersQuery)
  const save = useToastMutation({
    mutationFn: (input: LeadInput) => (lead ? leadsApi.update(lead.id, input) : leadsApi.create(input)),
    onSuccess: onClose,
    successMessage: 'Lead guardado',
    errorMessage: 'No se pudo guardar el lead'
  })
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: lead?.name ?? '',
      company: lead?.company ?? '',
      email: lead?.email ?? '',
      phone: lead?.phone ?? '',
      status: lead?.status ?? 'New',
      priority: lead?.priority ?? 'Medium',
      assignedUserId: String(lead?.assignedUser?.id ?? ''),
      notes: lead?.notes ?? ''
    }
  })
  const onSubmit = handleSubmit(({ assignedUserId, ...values }) =>
    save.mutate({ ...values, assignedUserId: Number(assignedUserId) || null })
  )

  return (
    <FormDialog
      title={lead ? 'Editar lead' : 'Nuevo lead'}
      loading={save.isPending}
      onSubmit={onSubmit}
      onClose={onClose}
    >
      <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { sm: '1fr 1fr' } }}>
        <FormField name='name' control={control} label='Nombre' />
        <FormField name='company' control={control} label='Empresa' />
        <FormField name='email' control={control} label='Email' type='email' />
        <FormField name='phone' control={control} label='Teléfono' type='tel' />
        <SelectField name='status' control={control} label='Etapa' options={LEAD_STATUSES} />
        <SelectField name='priority' control={control} label='Prioridad' options={PRIORITIES} />
      </Box>
      <SelectField
        name='assignedUserId'
        control={control}
        label='Responsable'
        emptyLabel='Sin asignar'
        options={getAssigneeOptions(users, user, lead?.assignedUser)}
      />
      <FormField name='notes' control={control} label='Notas' multiline minRows={3} />
    </FormDialog>
  )
}

export default LeadDialog
