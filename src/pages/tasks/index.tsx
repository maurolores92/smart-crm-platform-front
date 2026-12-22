import type { AppPage } from 'src/types/page'
import TasksView from 'src/views/tasks/TasksView'

const TasksPage: AppPage = () => <TasksView />

TasksPage.title = 'Tareas'

export default TasksPage
