import { queryOptions } from '@tanstack/react-query'
import { activitiesApi, leadsApi, rolesApi, tasksApi, usersApi } from 'src/services/api'

export const allLeadsQuery = queryOptions({ queryKey: ['leads', 'all'], queryFn: leadsApi.all })
export const allTasksQuery = queryOptions({ queryKey: ['tasks', 'all'], queryFn: () => tasksApi.all() })
export const latestActivitiesQuery = queryOptions({
  queryKey: ['activities', 'latest'],
  queryFn: activitiesApi.latest
})
export const usersQuery = queryOptions({ queryKey: ['users'], queryFn: usersApi.all })
export const rolesQuery = queryOptions({ queryKey: ['roles'], queryFn: rolesApi.all })

export const leadTasksQuery = (leadId: number) =>
  queryOptions({ queryKey: ['tasks', 'lead', leadId], queryFn: () => tasksApi.all({ leadId }) })
export const leadActivitiesQuery = (leadId: number) =>
  queryOptions({ queryKey: ['activities', 'lead', leadId], queryFn: () => leadsApi.activities(leadId) })
