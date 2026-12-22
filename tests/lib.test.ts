import { isOverdue, summarize } from 'src/lib/dashboard'
import { formatDay, toDay } from 'src/lib/dates'
import { getSafeReturnUrl } from 'src/lib/navigation'
import { getAssigneeOptions } from 'src/lib/people'
import { toSlug } from 'src/lib/roles'
import { getNavItems } from 'src/navigation/vertical'
import type { Lead, Task } from 'src/types'
import { describe, expect, it } from 'vitest'

const NOW = new Date(2026, 5, 15, 10)

const createLead = (changes: Partial<Lead> = {}): Lead => ({
  id: 1,
  name: 'Ana Ruiz',
  company: 'Estudio Ruiz',
  email: 'ana@prueba.test',
  phone: null,
  status: 'New',
  priority: 'Medium',
  notes: null,
  assignedUser: null,
  createdAt: NOW.toISOString(),
  ...changes
})

const createTask = (changes: Partial<Task> = {}): Task => ({
  id: 1,
  title: 'Llamar',
  description: null,
  status: 'Pending',
  priority: 'Medium',
  dueDate: null,
  assignedUser: null,
  lead: null,
  createdAt: NOW.toISOString(),
  ...changes
})

describe('fechas', () => {
  it('muestra el día del vencimiento sin correrlo por el huso horario', () => {
    expect(formatDay('2026-06-15T00:00:00.000Z')).toContain('15')
    expect(toDay(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05')
  })

  it('una tarea vence al terminar su día', () => {
    expect(isOverdue({ status: 'Pending', dueDate: '2026-06-15T00:00:00.000Z' }, '2026-06-15')).toBe(false)
    expect(isOverdue({ status: 'Pending', dueDate: '2026-06-14T00:00:00.000Z' }, '2026-06-15')).toBe(true)
    expect(isOverdue({ status: 'Completed', dueDate: '2026-06-14T00:00:00.000Z' }, '2026-06-15')).toBe(false)
    expect(isOverdue({ status: 'Pending', dueDate: null }, '2026-06-15')).toBe(false)
  })
})

describe('resumen del panel', () => {
  it('cuenta leads y tareas', () => {
    const summary = summarize(
      [
        createLead({ id: 1, priority: 'High' }),
        createLead({ id: 2, status: 'Closed', priority: 'High' }),
        createLead({ id: 3, createdAt: new Date(2026, 3, 30, 22).toISOString() })
      ],
      [
        createTask({ id: 1, dueDate: '2026-06-20T00:00:00.000Z' }),
        createTask({ id: 2, dueDate: '2026-06-01T00:00:00.000Z' }),
        createTask({ id: 3, status: 'Completed', dueDate: '2026-06-01T00:00:00.000Z' }),
        createTask({ id: 4 })
      ],
      NOW
    )

    expect(summary).toMatchObject({ openLeads: 2, closedRate: 33, pendingTasks: 3, overdueTasks: 1 })
    expect(summary.months.map(({ count }) => count)).toEqual([0, 0, 0, 1, 0, 2])
    expect(summary.priorityLeads.map(({ id }) => id)).toEqual([1])
    expect(summary.nextTasks.map(({ id }) => id)).toEqual([2, 1])
  })

  it('funciona sin datos', () => {
    expect(summarize([], [], NOW)).toMatchObject({ openLeads: 0, closedRate: 0, nextTasks: [] })
  })
})

describe('navegación', () => {
  it('muestra usuarios y roles solo a quien administra', () => {
    const getPaths = (isAdmin: boolean) => getNavItems(isAdmin).map(({ path }) => path)

    expect(getPaths(false)).not.toContain('/settings/users')
    expect(getPaths(true)).toEqual(expect.arrayContaining(['/settings/users', '/settings/roles']))
  })

  it('acepta rutas internas para volver', () => {
    expect(getSafeReturnUrl('/leads?page=2')).toBe('/leads?page=2')
  })

  it.each(['https://sitio.malo', '//sitio.malo', '/\\sitio.malo', 'javascript:alert(1)', undefined, ['/leads']])(
    'rechaza %s',
    url => {
      expect(getSafeReturnUrl(url)).toBeNull()
    }
  )
})

describe('usuarios y roles', () => {
  it('arma el nombre interno de un rol', () => {
    expect(toSlug('  Atención al cliente ')).toBe('atencion-al-cliente')
    expect(toSlug('¡!')).toBe('')
  })

  it('ofrece también a quien ya estaba asignado, sin repetirlo', () => {
    const ana = { id: 1, name: 'Ana', lastName: 'Ruiz', email: 'ana@prueba.test' }
    const bruno = { id: 2, name: 'Bruno', lastName: 'Sosa', email: 'bruno@prueba.test' }

    expect(getAssigneeOptions([ana], ana, bruno, null)).toEqual([
      { value: 1, label: 'Ana Ruiz' },
      { value: 2, label: 'Bruno Sosa' }
    ])
  })
})
