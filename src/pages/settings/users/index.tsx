import type { AppPage } from 'src/types/page'
import UsersView from 'src/views/users/UsersView'

const UsersPage: AppPage = () => <UsersView />

UsersPage.title = 'Usuarios'
UsersPage.access = 'admin'

export default UsersPage
