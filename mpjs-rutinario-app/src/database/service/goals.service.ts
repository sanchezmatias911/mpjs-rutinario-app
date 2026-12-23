import { SQLiteDatabase } from 'expo-sqlite';
import { GoalWithProgress } from '../../types/models';
import {
    deleteGoal,
    getGoalsWithProgress,
    insertGoal,
    updateGoalRow,
} from '../dao/goals.dao';

export async function listGoals(
  db: SQLiteDatabase
): Promise<GoalWithProgress[]> {
  return getGoalsWithProgress(db);
}

export async function createGoal(
  db: SQLiteDatabase,
  title: string,
  description: string,
  habitIds: number[] = []
): Promise<number> {
  const cleanTitle = title.trim();
  if (!cleanTitle) {
    throw new Error('El título del objetivo es obligatorio.');
  }
  return insertGoal(db, cleanTitle, description.trim(), habitIds);
}

export async function removeGoal(
  db: SQLiteDatabase,
  id: number
): Promise<void> {
  await deleteGoal(db, id);
}

export async function updateGoal(
  db: SQLiteDatabase,
  id: number,
  title: string,
  description: string,
  habitIds: number[] = []
): Promise<void> {
  const cleanTitle = title.trim();
  if (!cleanTitle) {
    throw new Error('El título del objetivo es obligatorio.');
  }
  await updateGoalRow(db, id, cleanTitle, description.trim(), habitIds);
}