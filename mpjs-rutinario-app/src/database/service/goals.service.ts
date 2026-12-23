import { SQLiteDatabase } from 'expo-sqlite';
import { GoalWithProgress } from '../../types/models';
import {
    deleteGoal,
    getGoalsWithProgress,
    insertGoal,
} from '../dao/goals.dao';

export async function listGoals(
  db: SQLiteDatabase
): Promise<GoalWithProgress[]> {
  return getGoalsWithProgress(db);
}

export async function createGoal(
  db: SQLiteDatabase,
  title: string,
  description: string
): Promise<number> {
  const cleanTitle = title.trim();
  if (!cleanTitle) {
    throw new Error('El título del objetivo es obligatorio.');
  }
  return insertGoal(db, cleanTitle, description.trim());
}

export async function removeGoal(
  db: SQLiteDatabase,
  id: number
): Promise<void> {
  await deleteGoal(db, id);
}