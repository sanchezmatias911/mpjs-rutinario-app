import * as SQLite from 'expo-sqlite';
import {
    countTasksByDate,
    deleteTaskRow,
    findDatesWithTasks,
    findTasksByDate,
    findTasksByHabitId,
    insertTask,
    updateTaskDoneState,
    updateTaskRow,
} from '../../database/dao/task.dao';
import { Task } from '../../types/models';
import { getTodayISO } from '../../utils/date';

export async function getTasksForDate(
  db: SQLite.SQLiteDatabase,
  date: string
): Promise<Task[]> {
  return findTasksByDate(db, date);
}

export async function getTodayTasksSummary(
  db: SQLite.SQLiteDatabase
): Promise<{ total: number; done: number; pending: number }> {
  return countTasksByDate(db, getTodayISO());
}

export async function getTaskDates(
  db: SQLite.SQLiteDatabase
): Promise<string[]> {
  return findDatesWithTasks(db);
}

export async function addTask(
  db: SQLite.SQLiteDatabase,
  date: string,
  title: string,
  description: string,
  habitIds: number[] = []
): Promise<number> {
  const cleanTitle = title.trim();
  if (!cleanTitle) {
    throw new Error('El nombre de la tarea es obligatorio.');
  }
  return insertTask(db, date, cleanTitle, description.trim(), habitIds);
}

export async function updateTask(
  db: SQLite.SQLiteDatabase,
  id: number,
  title: string,
  description: string,
  habitIds: number[] = []
): Promise<void> {
  const cleanTitle = title.trim();
  if (!cleanTitle) {
    throw new Error('El nombre de la tarea es obligatorio.');
  }
  await updateTaskRow(db, id, cleanTitle, description.trim(), habitIds);
}

export async function toggleTaskStatus(
  db: SQLite.SQLiteDatabase,
  task: Task
): Promise<0 | 1> {
  const nextDone: 0 | 1 = task.is_done === 1 ? 0 : 1;
  await updateTaskDoneState(db, task.id, nextDone);
  return nextDone;
}

export async function removeTask(
  db: SQLite.SQLiteDatabase,
  id: number
): Promise<void> {
  await deleteTaskRow(db, id);
}

export async function getTasksForHabit(
  db: SQLite.SQLiteDatabase,
  habitId: number
): Promise<Task[]> {
  return findTasksByHabitId(db, habitId);
}