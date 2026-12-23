import { SQLiteDatabase } from 'expo-sqlite';
import { GoalWithProgress } from '../../types/models';

interface GoalRow {
  id: number;
  title: string;
  description: string;
  created_at: string;
  habits_count: number;
  completed_tasks: number;
  total_tasks: number;
  habit_ids_csv: string | null;
}

const parseIds = (csv: string | null): number[] =>
  csv
    ? csv
        .split(',')
        .map((value) => Number(value))
        .filter((num) => !Number.isNaN(num))
    : [];

async function syncGoalHabits(
  db: SQLiteDatabase,
  goalId: number,
  habitIds: number[]
): Promise<void> {
  await db.runAsync(`DELETE FROM goal_habits WHERE goal_id = ?;`, [goalId]);
  const uniqueIds = Array.from(new Set(habitIds));
  for (const habitId of uniqueIds) {
    await db.runAsync(
      `INSERT OR IGNORE INTO goal_habits (goal_id, habit_id) VALUES (?, ?);`,
      [goalId, habitId]
    );
  }
}

export async function getGoalsWithProgress(
  db: SQLiteDatabase
): Promise<GoalWithProgress[]> {
  const rows = await db.getAllAsync<GoalRow>(`
    SELECT
      g.id,
      g.title,
      g.description,
      g.created_at,
      COUNT(DISTINCT gh.habit_id) AS habits_count,
      COUNT(DISTINCT CASE WHEN t.is_done = 1 THEN t.id END) AS completed_tasks,
      COUNT(DISTINCT t.id) AS total_tasks,
      GROUP_CONCAT(DISTINCT gh.habit_id) AS habit_ids_csv
    FROM goals g
    LEFT JOIN goal_habits gh ON gh.goal_id = g.id
    LEFT JOIN task_habits th ON th.habit_id = gh.habit_id
    LEFT JOIN tasks t ON t.id = th.task_id
    GROUP BY g.id
    ORDER BY g.id DESC;
  `);

  return rows.map(({ habit_ids_csv, ...goal }) => ({
    ...goal,
    habit_ids: parseIds(habit_ids_csv),
  }));
}

export async function insertGoal(
  db: SQLiteDatabase,
  title: string,
  description: string,
  habitIds: number[] = []
): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO goals (title, description) VALUES (?, ?);`,
    [title, description]
  );
  await syncGoalHabits(db, result.lastInsertRowId, habitIds);
  return result.lastInsertRowId;
}

export async function deleteGoal(
  db: SQLiteDatabase,
  id: number
): Promise<void> {
  await db.runAsync(`DELETE FROM goals WHERE id = ?;`, [id]);
}

export async function updateGoalRow(
  db: SQLiteDatabase,
  id: number,
  title: string,
  description: string,
  habitIds: number[] = []
): Promise<void> {
  await db.runAsync(
    `UPDATE goals SET title = ?, description = ? WHERE id = ?;`,
    [title, description, id]
  );
  await syncGoalHabits(db, id, habitIds);
}