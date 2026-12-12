import type { Task } from './task'

// today — сегодняшняя дата в формате ГГГГ-ММ-ДД. dueDate хранится в том же формате,
// поэтому даты можно сравнивать как строки.
export function countOverdueTasks(tasks: readonly Task[], today: string): number {
  return tasks.filter((task) => isOverdue(task, today)).length
}

function isOverdue(task: Task, today: string): boolean {
  return task.status !== 'done' && !!task.dueDate && task.dueDate < today
}
