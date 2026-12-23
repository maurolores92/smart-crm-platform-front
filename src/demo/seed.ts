import type { ActivityType, AuthUser, LeadStatus, Priority, Role, TaskStatus, User } from 'src/types'

type StoredLead = {
  id: number
  name: string
  company: string
  email: string
  phone: string | null
  status: LeadStatus
  priority: Priority
  notes: string | null
  assignedUserId: number | null
  createdAt: string
}

type StoredTask = {
  id: number
  title: string
  description: string | null
  status: TaskStatus
  priority: Priority
  dueDate: string | null
  assignedUserId: number | null
  leadId: number | null
  createdAt: string
}

type StoredActivity = {
  id: number
  content: string
  type: ActivityType
  leadId: number
  userId: number
  createdAt: string
}

type StoredUser = Omit<User, 'role'> & { roleId: number | null }

export type DemoDatabase = {
  nextId: number
  roles: Role[]
  users: StoredUser[]
  leads: StoredLead[]
  tasks: StoredTask[]
  activities: StoredActivity[]
}

export const DEMO_USER: AuthUser = {
  id: 1,
  name: 'Invitado',
  lastName: 'Demo',
  email: 'invitado@demo.test',
  role: 'admin',
  isAdmin: true
}

const DAY = 86_400_000

type LeadRow = [string, string, LeadStatus, Priority, number | null, number, string | null]
type TaskRow = [string, TaskStatus, Priority, number | null, number, number | null]
type ActivityRow = [number, ActivityType, number, number, string]

/** Nombre, empresa, etapa, prioridad, responsable, antigüedad en días y notas. */
const LEADS: LeadRow[] = [
  ['Carla Méndez', 'Óptica del Faro', 'New', 'High', 2, 1, 'Quiere reemplazar las planillas por un sistema de turnos.'],
  ['Tomás Aguirre', 'Ferretería Norte', 'New', 'Medium', null, 3, 'Llegó por una recomendación.'],
  ['Julia Peralta', 'Estudio Peralta', 'New', 'Low', 3, 6, null],
  ['Bruno Salas', 'Viandas Salas', 'Contacted', 'Medium', 2, 12, 'Pidió que lo llamen por la tarde.'],
  ['Marina Costa', 'Hotel Las Dunas', 'Contacted', 'High', 1, 18, 'Necesita integrar reservas y facturación.'],
  ['Iván Robles', 'Transportes Robles', 'Contacted', 'Low', 3, 34, null],
  ['Lucas Ferreyra', 'Clínica Ferreyra', 'Proposal', 'High', 1, 41, 'La propuesta incluye recordatorios por WhatsApp.'],
  ['Sofía Bianchi', 'Librería Bianchi', 'Proposal', 'Medium', 2, 55, 'Comparando con otros dos presupuestos.'],
  ['Diego Luna', 'Gimnasio Impulso', 'Negotiation', 'High', 2, 63, 'Pide pagar en tres cuotas.'],
  ['Paula Ríos', 'Inmobiliaria Ríos', 'Negotiation', 'Medium', 1, 79, null],
  ['Nadia Torres', 'Panadería La Espiga', 'Closed', 'Medium', 3, 96, 'Contrato firmado.'],
  ['Hernán Vidal', 'Vidal Repuestos', 'Closed', 'High', 1, 121, 'Contrato firmado. Interesado en una segunda etapa.'],
  ['Rocío Campos', 'Campos Eventos', 'Closed', 'Low', 2, 148, null]
]

/** Título, estado, prioridad, responsable, vencimiento en días desde hoy y lead. */
const TASKS: TaskRow[] = [
  ['Preparar la demo para la óptica', 'Pending', 'High', 2, 1, 1],
  ['Llamar a Bruno por la tarde', 'Pending', 'Medium', 2, 0, 4],
  ['Relevar el sistema de reservas', 'In Progress', 'High', 1, 3, 5],
  ['Ajustar la propuesta de la clínica', 'In Progress', 'High', 1, 2, 7],
  ['Enviar el presupuesto actualizado', 'Pending', 'Medium', 2, -2, 8],
  ['Revisar las cuotas con administración', 'Pending', 'High', 3, 4, 9],
  ['Coordinar la visita a la inmobiliaria', 'Pending', 'Low', 1, 7, 10],
  ['Enviar el contrato firmado', 'Completed', 'Medium', 3, -9, 11],
  ['Actualizar la lista de precios', 'Completed', 'Low', 3, -15, null]
]

/** Lead, tipo, persona, horas transcurridas y detalle. */
const ACTIVITIES: ActivityRow[] = [
  [9, 'Call', 2, 2, 'Acepta el alcance. Queda definir la forma de pago.'],
  [7, 'Email', 1, 5, 'Envié la propuesta con los recordatorios por WhatsApp.'],
  [1, 'Note', 2, 20, 'Tiene dos sucursales y un solo calendario compartido.'],
  [5, 'Meeting', 1, 27, 'Mostró cómo cargan las reservas. Hoy lo hacen dos veces.'],
  [8, 'Follow Up', 2, 50, 'Va a responder después de reunirse con su socia.'],
  [4, 'Call', 2, 74, 'No atendió. Prefiere que lo llamen por la tarde.'],
  [10, 'Meeting', 1, 98, 'Recorrimos el circuito de alquileres de punta a punta.'],
  [11, 'Email', 3, 180, 'Recibimos el contrato firmado.']
]

const toEmail = (name: string) =>
  `${name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '.')}@ejemplo.test`

/** Datos inventados, con fechas relativas al momento en que se abre la demo. */
export const createSeed = (now = Date.now()): DemoDatabase => {
  const at = (offset: number) => new Date(now + offset).toISOString()

  return {
    nextId: 1000,
    roles: [
      { id: 1, name: 'Administrador', slug: 'admin', color: '#7367F0', userId: null },
      { id: 2, name: 'Ventas', slug: 'ventas', color: '#1E9E5A', userId: DEMO_USER.id },
      { id: 3, name: 'Administración', slug: 'administracion', color: '#C2410C', userId: DEMO_USER.id }
    ],
    users: [
      { id: 1, name: 'Invitado', lastName: 'Demo', email: DEMO_USER.email, phone: null, isAdmin: true, roleId: 1 },
      { id: 2, name: 'Ana', lastName: 'Suárez', email: 'ana@demo.test', phone: null, isAdmin: false, roleId: 2 },
      { id: 3, name: 'Martín', lastName: 'Paz', email: 'martin@demo.test', phone: null, isAdmin: false, roleId: 3 }
    ],
    leads: LEADS.map(([name, company, status, priority, assignedUserId, daysAgo, notes], index) => ({
      id: index + 1,
      name,
      company,
      email: toEmail(name),
      phone: null,
      status,
      priority,
      notes,
      assignedUserId,
      createdAt: at(-daysAgo * DAY)
    })),
    tasks: TASKS.map(([title, status, priority, assignedUserId, dueIn, leadId], index) => ({
      id: index + 1,
      title,
      description: null,
      status,
      priority,
      dueDate: dueIn === null ? null : at(dueIn * DAY).slice(0, 10),
      assignedUserId,
      leadId,
      createdAt: at(-(index + 1) * DAY)
    })),
    activities: ACTIVITIES.map(([leadId, type, userId, hoursAgo, content], index) => ({
      id: index + 1,
      leadId,
      type,
      userId,
      content,
      createdAt: at((-hoursAgo * DAY) / 24)
    }))
  }
}
