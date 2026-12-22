import { zodResolver } from '@hookform/resolvers/zod'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Skeleton from '@mui/material/Skeleton'
import Typography from '@mui/material/Typography'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import ActivityList from 'src/components/ActivityList'
import FormField from 'src/components/FormField'
import QueryError from 'src/components/QueryError'
import SelectField from 'src/components/SelectField'
import { useAuth } from 'src/context/AuthContext'
import { useToastMutation } from 'src/hooks/useToastMutation'
import { ACTIVITY_TYPES } from 'src/lib/labels'
import { requiredText } from 'src/lib/schemas'
import { leadActivitiesQuery } from 'src/queries'
import { activitiesApi } from 'src/services/api'
import { z } from 'zod'

const schema = z.object({
  type: z.enum(['Note', 'Call', 'Meeting', 'Email', 'Follow Up']),
  content: requiredText('Escribí qué pasó', 2000)
})

const LeadActivity = ({ leadId }: { leadId: number }) => {
  const { user } = useAuth()
  const { data, error, refetch } = useQuery(leadActivitiesQuery(leadId))
  const { control, handleSubmit, reset } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { type: 'Note', content: '' }
  })
  const create = useToastMutation({
    mutationFn: (values: z.infer<typeof schema>) => activitiesApi.create({ ...values, leadId, userId: user!.id }),
    onSuccess: () => reset(),
    successMessage: 'Actividad registrada',
    errorMessage: 'No se pudo registrar la actividad'
  })

  if (error) return <QueryError error={error} onRetry={refetch} />

  return (
    <>
      <Box
        component='form'
        noValidate
        onSubmit={handleSubmit(values => create.mutate(values))}
        sx={{ mb: 8, display: 'grid', gap: 4 }}
      >
        <SelectField name='type' control={control} label='Tipo' options={ACTIVITY_TYPES} />
        <FormField name='content' control={control} label='Detalle' multiline minRows={2} />
        <Button type='submit' variant='contained' loading={create.isPending} sx={{ justifySelf: 'start' }}>
          Registrar actividad
        </Button>
      </Box>
      {!data && <Skeleton height={80} />}
      {data?.length === 0 && (
        <Typography sx={{ color: 'text.secondary' }}>Todavía no hay actividad registrada.</Typography>
      )}
      {data && data.length > 0 && <ActivityList activities={data} label='Actividad del lead' />}
    </>
  )
}

export default LeadActivity
