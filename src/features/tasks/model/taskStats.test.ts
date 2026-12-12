import { describe, expect, it } from 'vitest'
import type { Task } from './task'
import { countOverdueTasks } from './taskStats'

function createTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 'task-1',
    title: 'Задача',
    description: '',
    status: 'todo',
    priority: 'medium',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z',
    ...overrides,
  }
}

const today = '2026-12-12'

describe('countOverdueTasks', () => {
  it('counts tasks due before today that are not done', () => {
    const tasks = [
      createTask({ id: 'task-todo', dueDate: '2026-12-11' }),
      createTask({ id: 'task-progress', status: 'in-progress', dueDate: '2026-09-12' }),
    ]

    expect(countOverdueTasks(tasks, today)).toBe(2)
  })

  it('does not count tasks due today or later', () => {
    const tasks = [
      createTask({ id: 'task-today', dueDate: today }),
      createTask({ id: 'task-tomorrow', status: 'in-progress', dueDate: '2026-12-13' }),
    ]

    expect(countOverdueTasks(tasks, today)).toBe(0)
  })

  it('does not count tasks without a due date', () => {
    expect(countOverdueTasks([createTask({ id: 'task-no-date' })], today)).toBe(0)
  })

  it('does not count done tasks with a past due date', () => {
    const tasks = [createTask({ id: 'task-done', status: 'done', dueDate: '2026-12-11' })]

    expect(countOverdueTasks(tasks, today)).toBe(0)
  })
})
