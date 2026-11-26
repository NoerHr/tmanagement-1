import data from '@/../product/sections/task-board/data.json'
import type { TaskBoardProps } from '@/../product/sections/task-board/types'
import { TaskBoard } from './components/TaskBoard'

// data.json is untyped: its string literals (status, role, color) widen to
// `string`, so narrow the seed arrays to the TaskBoard's union types.
const tasks = data.tasks as TaskBoardProps['tasks']
const users = data.users as TaskBoardProps['users']
const brands = data.brands as TaskBoardProps['brands']

export default function TaskBoardPreview() {
  // Set current user as Superior to demonstrate approval flow
  const currentUser = users.find(u => u.role === 'superior') || users[0]

  return (
    <TaskBoard
      tasks={tasks}
      users={users}
      brands={brands}
      categories={data.categories}
      taskTemplates={data.taskTemplates}
      currentUser={currentUser}
      onCreateTask={(template) => console.log('Create task with template:', template?.name || 'blank')}
      onViewTask={(id) => console.log('View task:', id)}
      onEditTask={(id) => console.log('Edit task:', id)}
      onDeleteTask={(id) => console.log('Delete task:', id)}
      onStatusChange={(taskId, status) => console.log('Status change:', taskId, '->', status)}
      onApproveTask={(id) => console.log('Approve task:', id)}
      onRequestRevision={(id, feedback) => console.log('Request revision:', id, feedback)}
      onToggleSubTask={(taskId, subTaskId) => console.log('Toggle sub-task:', taskId, subTaskId)}
      onAddSubTask={(taskId, title) => console.log('Add sub-task:', taskId, title)}
      onRemoveSubTask={(taskId, subTaskId) => console.log('Remove sub-task:', taskId, subTaskId)}
      onViewChange={(view) => console.log('View changed to:', view)}
      onFilterChange={(filters) => console.log('Filters changed:', filters)}
      onSearch={(query) => console.log('Search:', query)}
    />
  )
}
