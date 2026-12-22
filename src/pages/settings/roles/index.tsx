import type { AppPage } from 'src/types/page'
import RolesView from 'src/views/roles/RolesView'

const RolesPage: AppPage = () => <RolesView />

RolesPage.title = 'Roles'
RolesPage.access = 'admin'

export default RolesPage
