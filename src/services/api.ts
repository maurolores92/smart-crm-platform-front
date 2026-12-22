import type {
  Activity,
  ActivityType,
  AuthUser,
  Lead,
  LeadStatus,
  Page,
  PageParams,
  Priority,
  Role,
  Task,
  TaskStatus,
  User
} from 'src/types'
import { http } from './http'

export type Credentials = { email: string; password: string }
export type RegisterInput = Credentials & { name: string; lastName: string; phone: string }
export type SessionResponse = { accessToken: string; user: AuthUser }
export type LeadInput = {
  name: string
  company: string
  email: string
  phone: string
  status: LeadStatus
  priority: Priority
  notes: string
  assignedUserId: number | null
}
export type TaskInput = {
  title: string
  description: string
  status: TaskStatus
  priority: Priority
  dueDate: string | null
  assignedUserId: number | null
  leadId: number | null
}
export type ActivityInput = { content: string; type: ActivityType; leadId: number; userId: number }
export type UserInput = { name: string; lastName: string; email: string; roleId: number | null }
export type RoleInput = { name: string; slug: string; color: string }

/** Un filtro vacío (`''`) no se aplica. */
export type LeadFilters = { search: string; status: LeadStatus | ''; priority: Priority | '' }
export type TaskFilters = { search: string; status: TaskStatus | ''; priority: Priority | '' }

type ApiPage<T> = { data: T[]; total: number }

const getPage = async <T>(url: string, params: object): Promise<Page<T>> => {
  const { data, total } = await http.get<ApiPage<T>>(url, params)

  return { items: data, total }
}

/** Para las vistas que necesitan la lista completa, como el pipeline. */
const ALL = { page: 0, pageSize: 1000 }
const getAll = async <T>(url: string, params?: object) => (await getPage<T>(url, { ...ALL, ...params })).items

export const authApi = {
  login: (credentials: Credentials) => http.post<SessionResponse>('/auth/login', credentials),
  register: (input: RegisterInput) => http.post<SessionResponse>('/auth/register', input),
  me: () => http.get<AuthUser>('/auth/me')
}

export const leadsApi = {
  list: (params: LeadFilters & PageParams) => getPage<Lead>('/leads', params),
  all: () => getAll<Lead>('/leads'),
  create: (input: LeadInput) => http.post<Lead>('/leads', input),
  update: (id: number, input: Partial<LeadInput>) => http.patch<Lead>(`/leads/${id}`, input),
  remove: (id: number) => http.remove(`/leads/${id}`),
  activities: (id: number) => getAll<Activity>(`/leads/${id}/activities`)
}

export const tasksApi = {
  list: (params: TaskFilters & PageParams) => getPage<Task>('/tasks', params),
  all: (params?: { leadId: number }) => getAll<Task>('/tasks', params),
  create: (input: TaskInput) => http.post<Task>('/tasks', input),
  update: (id: number, input: Partial<TaskInput>) => http.patch<Task>(`/tasks/${id}`, input),
  remove: (id: number) => http.remove(`/tasks/${id}`)
}

export const activitiesApi = {
  latest: async () => (await getPage<Activity>('/activities', { page: 0, pageSize: 6 })).items,
  create: (input: ActivityInput) => http.post<Activity>('/activities', input)
}

export const usersApi = {
  /** Usuarios creados por la persona conectada. */
  all: () => http.get<User[]>('/users/all'),
  create: (input: UserInput & { password: string }) => http.post<User>('/users', input),
  update: (id: number, input: UserInput) => http.put<User>(`/users/${id}`, input),
  remove: (id: number) => http.remove(`/users/${id}`)
}

export const rolesApi = {
  /** Roles del sistema y los creados por la persona conectada. */
  all: async () =>
    (await Promise.all([http.get<Role[]>('/users/roles/available'), http.get<Role[]>('/users/roles/my-roles')])).flat(),
  create: (input: RoleInput) => http.post<Role>('/users/roles/create', input),
  update: (id: number, input: RoleInput) => http.put<Role>(`/users/roles/${id}`, input),
  remove: (id: number) => http.remove(`/users/roles/${id}`)
}
