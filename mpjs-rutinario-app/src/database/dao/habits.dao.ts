import * as SQLite from 'expo-sqlite';
import { Habit, HabitWithStats, Priority } from '../../types/models';

interface HabitStatsRow {
  id: number;
  name: string;
  description: string;
  priority: Priority;
  goal_id: number | null;
  created_at: string;
  completed_count: number;
  pending_count: number;
  last_completed_date: string | null;
  goal_ids_csv: string | null;
  goal_titles_csv: string | null;
}

const parseIds = (csv: string | null): number[] =>
  csv
    ? csv
        .split(',')
        .map((value) => Number(value))
        .filter((num) => !Number.isNaN(num))
    : [];

const parseStrings = (csv: string | null): string[] =>
  csv
    ? csv
        .split('|||')
        .map((value) => value.trim())
        .filter((value) => value.length > 0)
    : [];

async function syncHabitGoals(
  db: SQLite.SQLiteDatabase,
  habitId: number,
  goalIds: number[]
): Promise<void> {
  await db.runAsync('DELETE FROM goal_habits WHERE habit_id = ?;', [habitId]);
  const uniqueIds = Array.from(new Set(goalIds));
  for (const goalId of uniqueIds) {
    await db.runAsync(
      'INSERT OR IGNORE INTO goal_habits (goal_id, habit_id) VALUES (?, ?);',
      [goalId, habitId]
    );
  }
}

const mapHabitStatsRow = ({
  goal_ids_csv,
  goal_titles_csv,
  ...habit
}: HabitStatsRow): HabitWithStats => ({
  ...habit,
  goal_ids: parseIds(goal_ids_csv),
  goal_titles: parseStrings(goal_titles_csv),
});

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
  const rows = await db.getAllAsync<HabitStatsRow>(`
    SELECT
      h.id,
      h.name,
      h.description,
      h.priority,
      h.goal_id,
      h.created_at,
      COUNT(DISTINCT CASE WHEN t.is_done = 1 THEN t.id END) AS completed_count,
      COUNT(DISTINCT CASE WHEN t.is_done = 0 THEN t.id END) AS pending_count,
      MAX(CASE WHEN t.is_done = 1 THEN t.date END) AS last_completed_date,
      GROUP_CONCAT(DISTINCT gh.goal_id) AS goal_ids_csv,
      GROUP_CONCAT(DISTINCT g.title) AS goal_titles_csv
    FROM habits h
    LEFT JOIN goal_habits gh ON gh.habit_id = h.id
    LEFT JOIN goals g ON g.id = gh.goal_id
    LEFT JOIN task_habits th ON th.habit_id = h.id
    LEFT JOIN tasks t ON t.id = th.task_id
    GROUP BY h.id
    ORDER BY h.priority ASC, h.created_at DESC;
  `);

  return rows.map((row) => ({
    ...mapHabitStatsRow(row),
    goal_titles: row.goal_titles_csv
      ? row.goal_titles_csv.split(',').map((s) => s.trim()).filter(Boolean)
      : [],
  }));
}

export async function findHabitByIdWithStats(
  db: SQLite.SQLiteDatabase,
  id: number
): Promise<HabitWithStats | null> {
  const row = await db.getFirstAsync<HabitStatsRow>(
    `
    SELECT
      h.id,
      h.name,
      h.description,
      h.priority,
      h.goal_id,
      h.created_at,
      COUNT(DISTINCT CASE WHEN t.is_done = 1 THEN t.id END) AS completed_count,
      COUNT(DISTINCT CASE WHEN t.is_done = 0 THEN t.id END) AS pending_count,
      MAX(CASE WHEN t.is_done = 1 THEN t.date END) AS last_completed_date,
      GROUP_CONCAT(DISTINCT gh.goal_id) AS goal_ids_csv,
      GROUP_CONCAT(DISTINCT g.title) AS goal_titles_csv
    FROM habits h
    LEFT JOIN goal_habits gh ON gh.habit_id = h.id
    LEFT JOIN goals g ON g.id = gh.goal_id
    LEFT JOIN task_habits th ON th.habit_id = h.id
    LEFT JOIN tasks t ON t.id = th.task_id
    WHERE h.id = ?
    GROUP BY h.id;
  `,
    [id]
  );

  if (!row) return null;

  return {
    ...mapHabitStatsRow(row),
    goal_titles: row.goal_titles_csv
      ? row.goal_titles_csv.split(',').map((s) => s.trim()).filter(Boolean)
      : [],
  };
}

export async function insertHabit(
  db: SQLite.SQLiteDatabase,
  name: string,
  description: string,
  priority: Priority,
  goalIds: number[] = []
): Promise<number> {
  const result = await db.runAsync(
    'INSERT INTO habits (name, description, priority) VALUES (?, ?, ?);',
    [name, description, priority]
  );
  await syncHabitGoals(db, result.lastInsertRowId, goalIds);
  return result.lastInsertRowId;
}

export async function updateHabitRow(
  db: SQLite.SQLiteDatabase,
  id: number,
  name: string,
  description: string,
  priority: Priority,
  goalIds: number[] = []
): Promise<void> {
  await db.runAsync(
    'UPDATE habits SET name = ?, description = ?, priority = ? WHERE id = ?;',
    [name, description, priority, id]
  );
  await syncHabitGoals(db, id, goalIds);
}

export async function deleteHabitRow(
  db: SQLite.SQLiteDatabase,
  id: number
): Promise<void> {
  await db.runAsync('DELETE FROM habits WHERE id = ?;', [id]);
}