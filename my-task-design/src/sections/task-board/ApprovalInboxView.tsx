import data from '@/../product/sections/task-board/data.json'
import type { ApprovalInboxProps } from '@/../product/sections/task-board/types'
import { ApprovalInbox } from './components/ApprovalInbox'

// data.json is untyped: its string literals (status, role, color) widen to
// `string`, so narrow the seed arrays to the ApprovalInbox's union types.
const tasks = data.tasks as ApprovalInboxProps['tasksForReview']
const users = data.users as ApprovalInboxProps['users']
const brands = data.brands as ApprovalInboxProps['brands']

export default function ApprovalInboxPreview() {
  // Filter tasks to only show those with 'review' status
  const tasksForReview = tasks.filter(task => task.status === 'review')

  return (
    <ApprovalInbox
      tasksForReview={tasksForReview}
      users={users}
      brands={brands}
      categories={data.categories}
      onViewTask={(id) => console.log('View task:', id)}
      onApprove={(id) => console.log('Approve task:', id)}
      onRequestRevision={(id, feedback) => console.log('Request revision:', id, feedback)}
    />
  )
}
