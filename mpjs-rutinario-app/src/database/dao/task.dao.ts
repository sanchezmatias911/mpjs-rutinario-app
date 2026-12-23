import * as SQLite from 'expo-sqlite';
import { Task } from '../../types/models';

export async function findTasksByDate(
  db: SQLite.SQLiteDatabase,
  date: string
): Promise<Task[]> {
  return db.getAllAsync<Task>(
    `
    SELECT
      t.*,
      h.name AS habit_name
    FROM tasks t
    LEFT JOIN habits h ON h.id = t.habit_id
    WHERE t.date = ?
    ORDER BY t.is_done ASC, t.id DESC;
  `,
    [date]
  );
}

export async function countTasksByDate(
  db: SQLite.SQLiteDatabase,
  date: string
): Promise<{ total: number; done: number; pending: number }> {
  const row = await db.getFirstAsync<{
    total: number;
    done: number;
    pending: number;
  }>(
    `
    SELECT
      COUNT(*) AS total,
      COALESCE(SUM(CASE WHEN is_done = 1 THEN 1 ELSE 0 END), 0) AS done,
      COALESCE(SUM(CASE WHEN is_done = 0 THEN 1 ELSE 0 END), 0) AS pending
    FROM tasks
    WHERE date = ?;
  `,
    [date]
  );
  return row ?? { total: 0, done: 0, pending: 0 };
}

export async function findDatesWithTasks(
  db: SQLite.SQLiteDatabase
): Promise<string[]> {
  const rows = await db.getAllAsync<{ date: string }>(
    'SELECT DISTINCT date FROM tasks;'
  );
  return rows.map((r) => r.date);
}

export async function insertTask(
  db: SQLite.SQLiteDatabase,
  date: string,
  title: string,
  description: string,
  habitId: number | null
): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO tasks (date, title, description, is_done, habit_id)
     VALUES (?, ?, ?, 0, ?);`,
    [date, title, description, habitId]
  );
  return result.lastInsertRowId;
}

export async function updateTaskDoneState(
  db: SQLite.SQLiteDatabase,
  id: number,
  nextDone: 0 | 1
): Promise<void> {
  await db.runAsync(
    `UPDATE tasks
     SET is_done = ?, completed_at = CASE WHEN ? = 1 THEN datetime('now') ELSE NULL END
     WHERE id = ?;`,
    [nextDone, nextDone, id]
  );
}

export async function deleteTaskRow(
  db: SQLite.SQLiteDatabase,
  id: number
): Promise<void> {
  await db.runAsync('DELETE FROM tasks WHERE id = ?;', [id]);
}

export async function findTasksByHabitId(
  db: SQLite.SQLiteDatabase,
  habitId: number
): Promise<Task[]> {
  return db.getAllAsync<Task>(
    `
    SELECT
      t.*,
      h.name AS habit_name
    FROM tasks t
    LEFT JOIN habits h ON h.id = t.habit_id
    WHERE t.habit_id = ?
    ORDER BY t.date DESC, t.id DESC;
  `,
    [habitId]
  );
}