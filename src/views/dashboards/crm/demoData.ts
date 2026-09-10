export type PipelineStageId = 'New' | 'Contacted' | 'Proposal' | 'Negotiation' | 'Closed'

export type PipelineStage = {
  id: PipelineStageId
  label: string
  count: number
  value: number
  conversionFromPrevious: number | null
}

export type HotLead = {
  id: number
  name: string
  company: string
  value: number
  status: PipelineStageId
  priority: 'High' | 'Medium' | 'Low'
  owner: string
  nextStep: string
  dueIn: string
}

export type DashboardTask = {
  id: number
  title: string
  lead: string
  due: string
  overdue: boolean
  priority: 'High' | 'Medium' | 'Low'
}

export type TeamMember = {
  id: number
  name: string
  role: string
  closed: number
  pipeline: number
  conversion: number
}

export type ActivityItem = {
  id: number
  title: string
  detail: string
  time: string
  icon: string
  color: 'primary' | 'success' | 'warning' | 'info' | 'error'
}

export const pipelineStages: PipelineStage[] = [
  { id: 'New', label: 'Nuevo', count: 42, value: 486000, conversionFromPrevious: null },
  { id: 'Contacted', label: 'Contactado', count: 31, value: 612000, conversionFromPrevious: 74 },
  { id: 'Proposal', label: 'Propuesta', count: 18, value: 734000, conversionFromPrevious: 58 },
  { id: 'Negotiation', label: 'Negociación', count: 11, value: 398000, conversionFromPrevious: 61 },
  { id: 'Closed', label: 'Cerrado', count: 9, value: 287000, conversionFromPrevious: 82 }
]

export const monthlySeries = {
  months: ['Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep'],
  leads: [28, 34, 31, 46, 41, 52],
  closed: [6, 8, 7, 11, 9, 14]
}

export const kpis = {
  activeLeads: 111,
  pipelineValue: 2517000,
  winRate: 18.4,
  overdueTasks: 7,
  meetingsToday: 5,
  avgCycleDays: 21
}

export const hotLeads: HotLead[] = [
  {
    id: 1,
    name: 'Lucía Ferraro',
    company: 'Andes Logistics',
    value: 186000,
    status: 'Negotiation',
    priority: 'High',
    owner: 'Martín Ríos',
    nextStep: 'Revisión de propuesta final',
    dueIn: 'Hoy 16:00'
  },
  {
    id: 2,
    name: 'Pablo Gómez',
    company: 'Norte Salud',
    value: 124000,
    status: 'Proposal',
    priority: 'High',
    owner: 'Ana Vidal',
    nextStep: 'Demo con dirección',
    dueIn: 'Mañana'
  },
  {
    id: 3,
    name: 'Carla Méndez',
    company: 'Ruta Sur S.A.',
    value: 98000,
    status: 'Negotiation',
    priority: 'Medium',
    owner: 'Martín Ríos',
    nextStep: 'Ajuste de alcance',
    dueIn: 'Vie 12:30'
  },
  {
    id: 4,
    name: 'Diego Álvarez',
    company: 'Puerto Digital',
    value: 72000,
    status: 'Contacted',
    priority: 'High',
    owner: 'Sofía Klein',
    nextStep: 'Enviar caso de éxito',
    dueIn: 'Hoy 11:00'
  },
  {
    id: 5,
    name: 'Elena Ruiz',
    company: 'Campo Verde',
    value: 54000,
    status: 'Proposal',
    priority: 'Medium',
    owner: 'Ana Vidal',
    nextStep: 'Confirmar presupuesto',
    dueIn: 'Lun 09:00'
  }
]

export const upcomingTasks: DashboardTask[] = [
  {
    id: 1,
    title: 'Llamar a Lucía Ferraro',
    lead: 'Andes Logistics',
    due: 'Hoy 16:00',
    overdue: false,
    priority: 'High'
  },
  {
    id: 2,
    title: 'Enviar caso de éxito',
    lead: 'Puerto Digital',
    due: 'Hoy 11:00',
    overdue: true,
    priority: 'High'
  },
  {
    id: 3,
    title: 'Preparar demo comercial',
    lead: 'Norte Salud',
    due: 'Mañana 10:00',
    overdue: false,
    priority: 'High'
  },
  {
    id: 4,
    title: 'Actualizar pipeline semanal',
    lead: 'Equipo comercial',
    due: 'Vie 18:00',
    overdue: false,
    priority: 'Medium'
  },
  {
    id: 5,
    title: 'Seguimiento post reunión',
    lead: 'Ruta Sur S.A.',
    due: 'Vie 12:30',
    overdue: false,
    priority: 'Medium'
  }
]

export const team: TeamMember[] = [
  { id: 1, name: 'Martín Ríos', role: 'Closer', closed: 5, pipeline: 612000, conversion: 24 },
  { id: 2, name: 'Ana Vidal', role: 'Account exec', closed: 4, pipeline: 498000, conversion: 21 },
  { id: 3, name: 'Sofía Klein', role: 'SDR', closed: 3, pipeline: 276000, conversion: 16 },
  { id: 4, name: 'Julián Costa', role: 'SDR', closed: 2, pipeline: 214000, conversion: 12 }
]

export const recentActivity: ActivityItem[] = [
  {
    id: 1,
    title: 'Oportunidad movida a Negociación',
    detail: 'Andes Logistics · $186.000',
    time: 'Hace 12 min',
    icon: 'tabler:arrows-exchange',
    color: 'primary'
  },
  {
    id: 2,
    title: 'Reunión confirmada',
    detail: 'Norte Salud · demo con dirección',
    time: 'Hace 41 min',
    icon: 'tabler:calendar-check',
    color: 'success'
  },
  {
    id: 3,
    title: 'Lead calificado',
    detail: 'Puerto Digital · prioridad alta',
    time: 'Hace 2 h',
    icon: 'tabler:flame',
    color: 'warning'
  },
  {
    id: 4,
    title: 'Tarea vencida',
    detail: 'Enviar caso de éxito a Diego Álvarez',
    time: 'Hace 3 h',
    icon: 'tabler:alert-circle',
    color: 'error'
  },
  {
    id: 5,
    title: 'Nuevo lead inbound',
    detail: 'Campo Verde · formulario web',
    time: 'Hace 4 h',
    icon: 'tabler:user-plus',
    color: 'info'
  }
]

export const statusLabels: Record<PipelineStageId, string> = {
  New: 'Nuevo',
  Contacted: 'Contactado',
  Proposal: 'Propuesta',
  Negotiation: 'Negociación',
  Closed: 'Cerrado'
}
