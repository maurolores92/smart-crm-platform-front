import type { ActivityType, LeadStatus, Priority, TaskStatus } from 'src/types'

type Color = 'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'error'
type Option<T> = { value: T; label: string; color: Color }

/** Etapas del pipeline, en orden. */
export const LEAD_STATUSES: Option<LeadStatus>[] = [
  { value: 'New', label: 'Nuevo', color: 'info' },
  { value: 'Contacted', label: 'Contactado', color: 'warning' },
  { value: 'Proposal', label: 'Propuesta', color: 'primary' },
  { value: 'Negotiation', label: 'Negociación', color: 'secondary' },
  { value: 'Closed', label: 'Cerrado', color: 'success' }
]

export const TASK_STATUSES: Option<TaskStatus>[] = [
  { value: 'Pending', label: 'Pendiente', color: 'warning' },
  { value: 'In Progress', label: 'En progreso', color: 'info' },
  { value: 'Completed', label: 'Completada', color: 'success' }
]

export const PRIORITIES: Option<Priority>[] = [
  { value: 'Low', label: 'Baja', color: 'success' },
  { value: 'Medium', label: 'Media', color: 'warning' },
  { value: 'High', label: 'Alta', color: 'error' }
]

export const ACTIVITY_TYPES: (Option<ActivityType> & { icon: string })[] = [
  { value: 'Note', label: 'Nota', color: 'secondary', icon: 'tabler:note' },
  { value: 'Call', label: 'Llamada', color: 'success', icon: 'tabler:phone' },
  { value: 'Meeting', label: 'Reunión', color: 'primary', icon: 'tabler:users' },
  { value: 'Email', label: 'Correo', color: 'info', icon: 'tabler:mail' },
  { value: 'Follow Up', label: 'Seguimiento', color: 'warning', icon: 'tabler:refresh' }
]

export const findOption = <T extends { value: string }>(options: T[], value: string) =>
  options.find(option => option.value === value) ?? options[0]
