import { Task } from '../../types/models';
import { getTodayISO, isPastDate } from '../../utils/date';
import { TaskRepository } from '../repositories/types';

export const createTaskService = (repo: TaskRepository) => ({
  getTasksForDate: (date: string): Promise<Task[]> => repo.findByDate(date),

  getTodayTasksSummary: () => repo.countByDate(getTodayISO()),

  getTaskDates: (): Promise<string[]> => repo.findDatesWithTasks(),

  addTask: async (
    date: string,
    title: string,
    description: string,
    habitIds: number[] = []
  ): Promise<number> => {
    if (isPastDate(date)) {
      throw new Error('No se pueden crear tareas en días anteriores a hoy.');
    }

    const cleanTitle = title.trim();
    if (!cleanTitle) {
      throw new Error('El nombre de la tarea es obligatorio.');
    }
    return repo.insert(date, cleanTitle, description.trim(), habitIds);
  },

  updateTask: async (
    id: number,
    title: string,
    description: string,
    habitIds: number[] = []
  ): Promise<void> => {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      throw new Error('El nombre de la tarea es obligatorio.');
    }
    await repo.update(id, cleanTitle, description.trim(), habitIds);
  },

  toggleTaskStatus: async (task: Task): Promise<0 | 1> => {
    const nextDone: 0 | 1 = task.is_done === 1 ? 0 : 1;
    await repo.updateDoneState(task.id, nextDone);
    return nextDone;
  },

  removeTask: (id: number): Promise<void> => repo.delete(id),

  getTasksForHabit: (habitId: number): Promise<Task[]> =>
    repo.findByHabitId(habitId),
});

export type TaskService = ReturnType<typeof createTaskService>;