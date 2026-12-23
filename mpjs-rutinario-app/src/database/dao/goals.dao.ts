import { SQLiteDatabase } from 'expo-sqlite';
import { GoalWithProgress } from '../../types/models';

export async function getGoalsWithProgress(
  db: SQLiteDatabase
): Promise<GoalWithProgress[]> {
  return db.getAllAsync<GoalWithProgress>(`
    SELECT
      g.id,
      g.title,
      g.description,
      g.created_at,
      COUNT(DISTINCT h.id) AS habits_count,
      COUNT(CASE WHEN t.is_done = 1 THEN 1 END) AS completed_tasks,
      COUNT(t.id) AS total_tasks
    FROM goals g
    LEFT JOIN habits h ON h.goal_id = g.id
    LEFT JOIN tasks t ON t.habit_id = h.id
    GROUP BY g.id
    ORDER BY g.id DESC;
  `);
}

export async function insertGoal(
  db: SQLiteDatabase,
  title: string,
  description: string
): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO goals (title, description) VALUES (?, ?);`,
    [title, description]
  );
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
  description: string
): Promise<void> {
  await db.runAsync(
    `UPDATE goals SET title = ?, description = ? WHERE id = ?;`,
    [title, description, id]
  );
}