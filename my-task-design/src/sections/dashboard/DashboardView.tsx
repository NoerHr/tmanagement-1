import data from '@/../product/sections/dashboard/data.json'
import type { DashboardProps } from '@/../product/sections/dashboard/types'
import { Dashboard } from './components/Dashboard'

// data.json is untyped: its string literals (role, color, status, type)
// widen to `string`, so narrow the seed arrays to the Dashboard's union types.
const users = data.users as DashboardProps['users']
const brands = data.brands as DashboardProps['brands']
const tasks = data.tasks as DashboardProps['tasks']
const events = data.events as DashboardProps['events']
const attentionItems = data.attentionItems as DashboardProps['attentionItems']

export default function DashboardViewPreview() {
  return (
    <Dashboard
      users={users}
      brands={brands}
      tasks={tasks}
      subTasks={data.subTasks}
      events={events}
      taskStatistics={data.taskStatistics}
      workloadDistribution={data.workloadDistribution}
      upcomingLaunch={data.upcomingLaunch}
      attentionItems={attentionItems}
      onBrandFilterChange={(brandId) => console.log('Filter by brand:', brandId)}
      onTaskClick={(taskId) => console.log('Navigate to task:', taskId)}
      onReschedule={(taskId) => console.log('Reschedule task:', taskId)}
      onMarkDone={(taskId) => console.log('Mark task done:', taskId)}
      onApprove={(taskId) => console.log('Approve task:', taskId)}
      onRevise={(taskId) => console.log('Request revision for task:', taskId)}
    />
  )
}
