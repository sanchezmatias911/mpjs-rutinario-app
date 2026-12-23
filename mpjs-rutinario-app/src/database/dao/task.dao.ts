import * as SQLite from 'expo-sqlite';
import { Task } from '../../types/models';

interface TaskRow {
  id: number;
  date: string;
  title: string;
  description: string;
  is_done: number;
  habit_id: number | null;
  completed_at: string | null;
  created_at: string;
  habit_ids_csv: string | null;
  habit_names_csv: string | null;
}

const parseIds = (csv: string | null): number[] =>
  csv
    ? csv
        .split(',')
        .map((value) => Number(value))
        .filter((num) => !Number.isNaN(num))
    : [];

const parseNames = (csv: string | null): string[] =>
  csv
    ? csv
        .split(',')
        .map((value) => value.trim())
        .filter((value) => value.length > 0)
    : [];

const mapTaskRow = ({
  habit_ids_csv,
  habit_names_csv,
  ...task
}: TaskRow): Task => ({
  ...task,
  habit_ids: parseIds(habit_ids_csv),
  habit_names: parseNames(habit_names_csv),
});

async function syncTaskHabits(
  db: SQLite.SQLiteDatabase,
  taskId: number,
  habitIds: number[]
): Promise<void> {
  await db.runAsync('DELETE FROM task_habits WHERE task_id = ?;', [taskId]);
  const uniqueIds = Array.from(new Set(habitIds));
  for (const habitId of uniqueIds) {
    await db.runAsync(
      'INSERT OR IGNORE INTO task_habits (task_id, habit_id) VALUES (?, ?);',
      [taskId, habitId]
    );
  }
}

export async function findTasksByDate(
  db: SQLite.SQLiteDatabase,
  date: string
): Promise<Task[]> {
  const rows = await db.getAllAsync<TaskRow>(
    `
    SELECT
      t.*,
      GROUP_CONCAT(DISTINCT th.habit_id) AS habit_ids_csv,
      GROUP_CONCAT(DISTINCT h.name) AS habit_names_csv
    FROM tasks t
    LEFT JOIN task_habits th ON th.task_id = t.id
    LEFT JOIN habits h ON h.id = th.habit_id
    WHERE t.date = ?
    GROUP BY t.id
    ORDER BY t.is_done ASC, t.id DESC;
  `,
    [date]
  );

  return rows.map(mapTaskRow);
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
  habitIds: number[] = []
): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO tasks (date, title, description, is_done)
     VALUES (?, ?, ?, 0);`,
    [date, title, description]
  );
  await syncTaskHabits(db, result.lastInsertRowId, habitIds);
  return result.lastInsertRowId;
}

export async function updateTaskRow(
  db: SQLite.SQLiteDatabase,
  id: number,
  title: string,
  description: string,
  habitIds: number[] = []
): Promise<void> {
  await db.runAsync(
    `UPDATE tasks SET title = ?, description = ? WHERE id = ?;`,
    [title, description, id]
  );
  await syncTaskHabits(db, id, habitIds);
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
  const rows = await db.getAllAsync<TaskRow>(
    `
    SELECT
      t.*,
      GROUP_CONCAT(DISTINCT th_all.habit_id) AS habit_ids_csv,
      GROUP_CONCAT(DISTINCT h_all.name) AS habit_names_csv
    FROM tasks t
    INNER JOIN task_habits th_filter
      ON th_filter.task_id = t.id AND th_filter.habit_id = ?
    LEFT JOIN task_habits th_all ON th_all.task_id = t.id
    LEFT JOIN habits h_all ON h_all.id = th_all.habit_id
    GROUP BY t.id
    ORDER BY t.date DESC, t.id DESC;
  `,
    [habitId]
  );

  return rows.map(mapTaskRow);
}