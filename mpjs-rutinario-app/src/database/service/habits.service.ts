import * as SQLite from 'expo-sqlite';
import {
    deleteHabitRow,
    findAllHabits,
    findHabitByIdWithStats,
    findHabitsWithStats,
    insertHabit,
    updateHabitRow,
} from '../../database/dao/habits.dao';
import { Habit, HabitWithStats, Priority } from '../../types/models';
import { daysSince } from '../../utils/date';

export type HabitStatus = 'active' | 'at_risk' | 'ignored' | 'new';

export function getHabitStatus(habit: HabitWithStats): {
  status: HabitStatus;
  label: string;
  daysInactive: number | null;
} {
  const days = daysSince(habit.last_completed_date);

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

export async function listHabits(
  db: SQLite.SQLiteDatabase
): Promise<Habit[]> {
  return findAllHabits(db);
}

export async function listHabitsWithStats(
  db: SQLite.SQLiteDatabase
): Promise<HabitWithStats[]> {
  return findHabitsWithStats(db);
}

export async function getHabitDetail(
  db: SQLite.SQLiteDatabase,
  id: number
): Promise<HabitWithStats | null> {
  return findHabitByIdWithStats(db, id);
}

export async function createHabit(
  db: SQLite.SQLiteDatabase,
  name: string,
  description: string,
  priority: Priority,
  goalIds: number[] = []
): Promise<number> {
  const cleanName = name.trim();
  if (!cleanName) {
    throw new Error('El nombre del hábito es obligatorio.');
  }
  return insertHabit(db, cleanName, description.trim(), priority, goalIds);
}

export async function updateHabit(
  db: SQLite.SQLiteDatabase,
  id: number,
  name: string,
  description: string,
  priority: Priority,
  goalIds: number[] = []
): Promise<void> {
  const cleanName = name.trim();
  if (!cleanName) {
    throw new Error('El nombre del hábito es obligatorio.');
  }
  await updateHabitRow(
    db,
    id,
    cleanName,
    description.trim(),
    priority,
    goalIds
  );
}

export async function removeHabit(
  db: SQLite.SQLiteDatabase,
  id: number
): Promise<void> {
  await deleteHabitRow(db, id);
}