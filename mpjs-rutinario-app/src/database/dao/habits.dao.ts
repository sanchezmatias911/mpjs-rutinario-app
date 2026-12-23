import * as SQLite from 'expo-sqlite';
import { Habit, HabitWithStats, Priority } from '../../types/models';

export async function findAllHabits(
  db: SQLite.SQLiteDatabase
): Promise<Habit[]> {
  return db.getAllAsync<Habit>(
    'SELECT * FROM habits ORDER BY priority ASC, name ASC;'
  );
}

export async function findHabitsWithStats(
  db: SQLite.SQLiteDatabase
): Promise<HabitWithStats[]> {
  return db.getAllAsync<HabitWithStats>(`
    SELECT
      h.id,
      h.name,
      h.description,
      h.priority,
      h.created_at,
      COUNT(CASE WHEN t.is_done = 1 THEN 1 END) AS completed_count,
      COUNT(CASE WHEN t.is_done = 0 THEN 1 END) AS pending_count,
      MAX(CASE WHEN t.is_done = 1 THEN t.date END) AS last_completed_date
    FROM habits h
    LEFT JOIN tasks t ON t.habit_id = h.id
    GROUP BY h.id
    ORDER BY h.priority ASC, h.created_at DESC;
  `);
}

export async function findHabitByIdWithStats(
  db: SQLite.SQLiteDatabase,
  id: number
): Promise<HabitWithStats | null> {
  return db.getFirstAsync<HabitWithStats>(
    `
    SELECT
      h.id,
      h.name,
      h.description,
      h.priority,
      h.created_at,
      COUNT(CASE WHEN t.is_done = 1 THEN 1 END) AS completed_count,
      COUNT(CASE WHEN t.is_done = 0 THEN 1 END) AS pending_count,
      MAX(CASE WHEN t.is_done = 1 THEN t.date END) AS last_completed_date
    FROM habits h
    LEFT JOIN tasks t ON t.habit_id = h.id
    WHERE h.id = ?
    GROUP BY h.id;
  `,
    [id]
  );
}

export async function insertHabit(
  db: SQLite.SQLiteDatabase,
  name: string,
  description: string,
  priority: Priority
): Promise<number> {
  const result = await db.runAsync(
    'INSERT INTO habits (name, description, priority) VALUES (?, ?, ?);',
    [name, description, priority]
  );
  return result.lastInsertRowId;
}

export async function updateHabitRow(
  db: SQLite.SQLiteDatabase,
  id: number,
  name: string,
  description: string,
  priority: Priority
): Promise<void> {
  await db.runAsync(
    'UPDATE habits SET name = ?, description = ?, priority = ? WHERE id = ?;',
    [name, description, priority, id]
  );
}

export async function deleteHabitRow(
  db: SQLite.SQLiteDatabase,
  id: number
): Promise<void> {
  await db.runAsync('DELETE FROM habits WHERE id = ?;', [id]);
}