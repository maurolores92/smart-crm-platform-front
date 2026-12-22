import type { NavLink } from 'src/@core/layouts/types'

const NAV_ITEMS: NavLink[] = [
  { title: 'Panel', icon: 'tabler:smart-home', path: '/dashboards' },
  { title: 'Leads', icon: 'tabler:address-book', path: '/leads' },
  { title: 'Pipeline', icon: 'tabler:layout-kanban', path: '/pipeline' },
  { title: 'Tareas', icon: 'tabler:checklist', path: '/tasks' }
]

const ADMIN_ITEMS: NavLink[] = [
  { title: 'Usuarios', icon: 'tabler:users', path: '/settings/users' },
  { title: 'Roles', icon: 'tabler:shield-lock', path: '/settings/roles' }
]

export const getNavItems = (isAdmin: boolean): NavLink[] => [...NAV_ITEMS, ...(isAdmin ? ADMIN_ITEMS : [])]
