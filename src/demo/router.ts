import type { Activity, Lead, Role, Task, User, UserSummary } from 'src/types'
import { DEMO_USER, type DemoDatabase } from './seed'

type Fields = Record<string, unknown>
export type DemoRequest = { method: string; path: string; params?: Fields; body?: Fields }

export class DemoHttpError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message)
  }
}

type Context = { db: DemoDatabase; id: number; params: Fields; body: Fields }
type Handler = (context: Context) => unknown
type Item = { id: number }

const findOrFail = <T extends Item>(items: T[], id: number): T => {
  const item = items.find(candidate => candidate.id === id)
  if (!item) throw new DemoHttpError(404, 'No encontrado')

  return item
}

const removeById = (items: Item[], id: number) => {
  items.splice(items.indexOf(findOrFail(items, id)), 1)
}

const insert = <T extends Item>({ db, body }: Context, items: T[], defaults: Partial<T> = {}): T => {
  const item = { ...defaults, ...body, id: db.nextId++, createdAt: new Date().toISOString() } as unknown as T
  items.push(item)

  return item
}

const patch = <T extends Item>({ id, body }: Context, items: T[]): T =>
  Object.assign(findOrFail(items, id), body, { id })

const getSummary = (db: DemoDatabase, id: number | null): UserSummary | null => {
  const user = db.users.find(candidate => candidate.id === id)

  return user ? { id: user.id, name: user.name, lastName: user.lastName, email: user.email } : null
}

const getLeadSummary = (db: DemoDatabase, id: number | null): Task['lead'] => {
  const lead = db.leads.find(candidate => candidate.id === id)

  return lead ? { id: lead.id, name: lead.name, company: lead.company } : null
}

const toLead = (db: DemoDatabase, { assignedUserId, ...lead }: DemoDatabase['leads'][number]): Lead => ({
  ...lead,
  assignedUser: getSummary(db, assignedUserId)
})

const toTask = (db: DemoDatabase, { assignedUserId, leadId, ...task }: DemoDatabase['tasks'][number]): Task => ({
  ...task,
  assignedUser: getSummary(db, assignedUserId),
  lead: getLeadSummary(db, leadId)
})

const toActivity = (
  db: DemoDatabase,
  { userId, leadId, ...activity }: DemoDatabase['activities'][number]
): Activity => ({ ...activity, user: getSummary(db, userId), lead: getLeadSummary(db, leadId) })

const toUser = (db: DemoDatabase, { roleId, ...user }: DemoDatabase['users'][number]): User => ({
  ...user,
  role: db.roles.find(role => role.id === roleId) ?? null
})

/** Lo más nuevo primero, como la API. */
const paginate = <T extends { createdAt: string }>(items: T[], { page = 0, pageSize = 10 }: Fields) => {
  const start = Number(page) * Number(pageSize)

  return {
    data: items.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(start, start + Number(pageSize)),
    total: items.length
  }
}

const matches = ({ search, status, priority }: Fields, item: { status: string; priority: string }, texts: string[]) =>
  (!status || item.status === status) &&
  (!priority || item.priority === priority) &&
  (!search || texts.some(text => text.toLowerCase().includes(String(search).toLowerCase())))

const assertFreeEmail = (db: DemoDatabase, email: unknown, ownId?: number) => {
  if (db.users.some(user => user.email === email && user.id !== ownId)) {
    throw new DemoHttpError(400, 'Ya existe un usuario con ese email')
  }
}

const withoutPassword = ({ body, ...context }: Context): Context => {
  const { password: _password, ...fields } = body

  return { ...context, body: fields }
}

/** Mismas rutas que el backend. */
const ROUTES: Record<string, Handler> = {
  'get /auth/me': () => DEMO_USER,

  'get /leads': ({ db, params }) =>
    paginate(
      db.leads
        .filter(lead => matches(params, lead, [lead.name, lead.company, lead.email]))
        .map(lead => toLead(db, lead)),
      params
    ),
  'post /leads': context => toLead(context.db, insert(context, context.db.leads)),
  'patch /leads/:id': context => toLead(context.db, patch(context, context.db.leads)),
  'delete /leads/:id': ({ db, id }) => {
    removeById(db.leads, id)
    db.activities = db.activities.filter(activity => activity.leadId !== id)
    for (const task of db.tasks) if (task.leadId === id) task.leadId = null
  },
  'get /leads/:id/activities': ({ db, id, params }) =>
    paginate(
      db.activities.filter(activity => activity.leadId === id).map(activity => toActivity(db, activity)),
      params
    ),

  'get /tasks': ({ db, params }) =>
    paginate(
      db.tasks
        .filter(task => matches(params, task, [task.title]) && (!params.leadId || task.leadId === params.leadId))
        .map(task => toTask(db, task)),
      params
    ),
  'post /tasks': context => toTask(context.db, insert(context, context.db.tasks)),
  'patch /tasks/:id': context => toTask(context.db, patch(context, context.db.tasks)),
  'delete /tasks/:id': ({ db, id }) => removeById(db.tasks, id),

  'get /activities': ({ db, params }) =>
    paginate(
      db.activities.map(activity => toActivity(db, activity)),
      params
    ),
  'post /activities': context => toActivity(context.db, insert(context, context.db.activities)),

  'get /users/all': ({ db }) => db.users.map(user => toUser(db, user)),
  'post /users': context => {
    assertFreeEmail(context.db, context.body.email)

    return toUser(
      context.db,
      insert(withoutPassword(context), context.db.users, { phone: null, isAdmin: false, roleId: null })
    )
  },
  'put /users/:id': context => {
    assertFreeEmail(context.db, context.body.email, context.id)

    return toUser(context.db, patch(withoutPassword(context), context.db.users))
  },
  'delete /users/:id': ({ db, id }) => {
    if (id === DEMO_USER.id) throw new DemoHttpError(400, 'No podés eliminar tu propio usuario')
    removeById(db.users, id)
    for (const item of [...db.leads, ...db.tasks]) if (item.assignedUserId === id) item.assignedUserId = null
  },

  'get /users/roles/available': ({ db }) => db.roles.filter(role => role.userId === null),
  'get /users/roles/my-roles': ({ db }) => db.roles.filter(role => role.userId !== null),
  'post /users/roles/create': context => insert<Role>(context, context.db.roles, { userId: DEMO_USER.id }),
  'put /users/roles/:id': context => patch(context, context.db.roles),
  'delete /users/roles/:id': ({ db, id }) => {
    removeById(db.roles, id)
    for (const user of db.users) if (user.roleId === id) user.roleId = null
  }
}

export const handleDemoRequest = (db: DemoDatabase, { method, path, params = {}, body = {} }: DemoRequest): unknown => {
  const id = Number(/\/(\d+)(?=\/|$)/.exec(path)?.[1])
  const handler = ROUTES[`${method.toLowerCase()} ${path.replace(/\/\d+(?=\/|$)/, '/:id')}`]
  if (!handler) throw new DemoHttpError(404, 'La demo no incluye esta función')

  return handler({ db, id, params, body })
}
