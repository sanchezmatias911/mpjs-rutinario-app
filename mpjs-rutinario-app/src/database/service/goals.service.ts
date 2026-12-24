import { GoalWithProgress } from '../../types/models';
import { GoalRepository } from '../repositories/types';

export const createGoalService = (repo: GoalRepository) => ({
  listGoals: (): Promise<GoalWithProgress[]> => repo.findAllWithProgress(),

  createGoal: async (
    title: string,
    description: string,
    habitIds: number[] = []
  ): Promise<number> => {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      throw new Error('El título del objetivo es obligatorio.');
    }
    return repo.insert(cleanTitle, description.trim(), habitIds);
  },

  updateGoal: async (
    id: number,
    title: string,
    description: string,
    habitIds: number[] = []
  ): Promise<void> => {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      throw new Error('El título del objetivo es obligatorio.');
    }
    await repo.update(id, cleanTitle, description.trim(), habitIds);
  },

  removeGoal: (id: number): Promise<void> => repo.delete(id),
});

export type GoalService = ReturnType<typeof createGoalService>;