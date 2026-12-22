export type LeadStatus = 'New' | 'Contacted' | 'Proposal' | 'Negotiation' | 'Closed'
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed'
export type Priority = 'Low' | 'Medium' | 'High'
export type ActivityType = 'Note' | 'Call' | 'Meeting' | 'Email' | 'Follow Up'

export type AuthUser = {
  id: number
  name: string
  lastName: string
  email: string
  /** Nombre interno del rol. */
  role: string | null
  isAdmin: boolean
}

export type Role = {
  id: number
  name: string
  slug: string
  color: string | null
  /** `null` en los roles del sistema. */
  userId: number | null
}

export type UserSummary = { id: number; name: string; lastName: string; email: string }
export type User = UserSummary & { phone: string | null; isAdmin: boolean; role: Role | null }

export type Lead = {
  id: number
  name: string
  company: string
  email: string
  phone: string | null
  status: LeadStatus
  priority: Priority
  notes: string | null
  assignedUser: UserSummary | null
  createdAt: string
}

export type Task = {
  id: number
  title: string
  description: string | null
  status: TaskStatus
  priority: Priority
  dueDate: string | null
  assignedUser: UserSummary | null
  lead: Pick<Lead, 'id' | 'name' | 'company'> | null
  createdAt: string
}

export type Activity = {
  id: number
  content: string
  type: ActivityType
  createdAt: string
  user: UserSummary | null
  lead?: Pick<Lead, 'id' | 'name' | 'company'> | null
}

export type PageParams = { page: number; pageSize: number }
export type Page<T> = { items: T[]; total: number }
