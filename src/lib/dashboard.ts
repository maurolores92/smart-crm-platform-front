import type { Lead, LeadStatus, Task } from 'src/types'
import { formatMonth, getDay, toDay } from './dates'

const MONTHS = 6
const LIST_SIZE = 5

export const isOverdue = ({ status, dueDate }: Pick<Task, 'status' | 'dueDate'>, today: string) =>
  status !== 'Completed' && dueDate !== null && getDay(dueDate) < today

/** Resumen del tablero a partir de los leads y las tareas. */
export const summarize = (leads: Lead[], tasks: Task[], now: Date) => {
  const today = toDay(now)
  const byStatus: Record<LeadStatus, number> = { New: 0, Contacted: 0, Proposal: 0, Negotiation: 0, Closed: 0 }
  for (const { status } of leads) byStatus[status] += 1

  const months = Array.from({ length: MONTHS }, (_item, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (MONTHS - 1 - index), 1)

    return {
      label: formatMonth(date),
      count: leads.filter(({ createdAt }) => toDay(new Date(createdAt)).slice(0, 7) === toDay(date).slice(0, 7)).length
    }
  })
  const pendingTasks = tasks.filter(({ status }) => status !== 'Completed')

  return {
    openLeads: leads.length - byStatus.Closed,
    closedRate: leads.length ? Math.round((byStatus.Closed / leads.length) * 100) : 0,
    pendingTasks: pendingTasks.length,
    overdueTasks: tasks.filter(task => isOverdue(task, today)).length,
    byStatus,
    months,
    priorityLeads: leads.filter(lead => lead.status !== 'Closed' && lead.priority === 'High').slice(0, LIST_SIZE),
    nextTasks: pendingTasks
      .filter(task => task.dueDate)
      .sort((a, b) => a.dueDate!.localeCompare(b.dueDate!))
      .slice(0, LIST_SIZE)
  }
}
