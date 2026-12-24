import { Habit, HabitWithStats, Priority } from '../../types/models';
import { daysSince } from '../../utils/date';
import { HabitRepository } from '../repositories/types';

export type HabitStatus = 'active' | 'at_risk' | 'ignored' | 'new';

export function getHabitStatus(habit: HabitWithStats): {
  status: HabitStatus;
  label: string;
  daysInactive: number | null;
} {
  const days = daysSince(habit.last_completed_date ?? null);

  if (days === null) {
    return { status: 'new', label: 'Sin avances aún', daysInactive: null };
  }
  if (days <= 2) {
    return {
      status: 'active',
      label: days === 0 ? 'Activo hoy' : `Activo (hace ${days} día/s)`,
      daysInactive: days,
    };
  }
  if (days <= 6) {
    return {
      status: 'at_risk',
      label: `En riesgo (hace ${days} días)`,
      daysInactive: days,
    };
  }
  return {
    status: 'ignored',
    label: `Ignorado (hace ${days} días)`,
    daysInactive: days,
  };
}

export const createHabitService = (repo: HabitRepository) => ({
  listHabits: (): Promise<Habit[]> => repo.findAll(),

  listHabitsWithStats: (): Promise<HabitWithStats[]> =>
    repo.findAllWithStats(),

  getHabitDetail: (id: number): Promise<HabitWithStats | null> =>
    repo.findByIdWithStats(id),

  createHabit: async (
    name: string,
    description: string,
    priority: Priority,
    goalIds: number[] = []
  ): Promise<number> => {
    const cleanName = name.trim();
    if (!cleanName) {
      throw new Error('El nombre del hábito es obligatorio.');
    }
    return repo.insert(cleanName, description.trim(), priority, goalIds);
  },

  updateHabit: async (
    id: number,
    name: string,
    description: string,
    priority: Priority,
    goalIds: number[] = []
  ): Promise<void> => {
    const cleanName = name.trim();
    if (!cleanName) {
      throw new Error('El nombre del hábito es obligatorio.');
    }
    await repo.update(id, cleanName, description.trim(), priority, goalIds);
  },

  removeHabit: (id: number): Promise<void> => repo.delete(id),
});

export type HabitService = ReturnType<typeof createHabitService>;