import { handleDemoRequest } from 'src/demo/router'
import { createSeed, DEMO_USER } from 'src/demo/seed'
import type { Activity, AuthUser, Lead, Role, Task, User } from 'src/types'
import { describe, expect, it } from 'vitest'

type Fields = Record<string, unknown>
type Page<T> = { data: T[]; total: number }

const createApi = () => {
  const db = createSeed(Date.parse('2026-01-10T12:00:00Z'))

  return <T>(method: string, path: string, { body, params }: { body?: Fields; params?: Fields } = {}) =>
    handleDemoRequest(db, { method, path, body, params }) as T
}

describe('API de la demo', () => {
  it('da acceso de administrador a quien la prueba', () => {
    expect(createApi()<AuthUser>('get', '/auth/me')).toMatchObject({ id: DEMO_USER.id, isAdmin: true })
  })

  it('filtra, ordena y pagina los leads', () => {
    const api = createApi()
    const { data, total } = api<Page<Lead>>('get', '/leads', { params: { page: 0, pageSize: 2, status: 'Closed' } })

    expect(total).toBe(3)
    expect(data).toHaveLength(2)
    expect(data[0].createdAt > data[1].createdAt).toBe(true)
    expect(api<Page<Lead>>('get', '/leads', { params: { search: 'ÓPTICA' } }).total).toBe(1)
  })

  it('cambia de etapa sin perder a la persona responsable', () => {
    const api = createApi()
    const lead = api<Lead>('patch', '/leads/1', { body: { status: 'Contacted' } })

    expect(lead).toMatchObject({ status: 'Contacted', assignedUser: { id: 2 } })
  })

  it('al eliminar un lead quita su actividad y suelta sus tareas', () => {
    const api = createApi()
    api('delete', '/leads/1')

    expect(api<Page<Activity>>('get', '/leads/1/activities').total).toBe(0)
    expect(api<Page<Task>>('get', '/tasks').data.find(task => task.id === 1)?.lead).toBeNull()
    expect(() => api('delete', '/leads/1')).toThrow('No encontrado')
  })

  it('no guarda contraseñas ni repite emails', () => {
    const api = createApi()
    const body = { name: 'Eva', lastName: 'Sol', email: 'eva@demo.test', roleId: 2, password: 'secreta' }

    expect(api<User>('post', '/users', { body })).not.toHaveProperty('password')
    expect(() => api('post', '/users', { body })).toThrow('Ya existe')
  })

  it('deja sin rol a quienes tenían uno eliminado', () => {
    const api = createApi()
    api('delete', '/users/roles/2')

    expect(api<Role[]>('get', '/users/roles/my-roles')).toHaveLength(1)
    expect(api<User[]>('get', '/users/all').find(user => user.id === 2)?.role).toBeNull()
  })
})
