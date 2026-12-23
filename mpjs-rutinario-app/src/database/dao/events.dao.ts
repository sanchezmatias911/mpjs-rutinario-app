import * as SQLite from 'expo-sqlite';
import { EventRecurrence, ImportantEvent } from '../../types/models';

export async function findEventsByDate(
  db: SQLite.SQLiteDatabase,
  date: string
): Promise<ImportantEvent[]> {
  return db.getAllAsync<ImportantEvent>(
    'SELECT * FROM events WHERE date = ? ORDER BY time ASC, id DESC;',
    [date]
  );
}

export async function findEventById(
  db: SQLite.SQLiteDatabase,
  id: number
): Promise<ImportantEvent | null> {
  return db.getFirstAsync<ImportantEvent>(
    'SELECT * FROM events WHERE id = ?;',
    [id]
  );
}

export async function findDatesWithEvents(
  db: SQLite.SQLiteDatabase
): Promise<string[]> {
  const rows = await db.getAllAsync<{ date: string }>(
    'SELECT DISTINCT date FROM events;'
  );
  return rows.map((r) => r.date);
}

export async function insertEvent(
  db: SQLite.SQLiteDatabase,
  date: string,
  time: string,
  title: string,
  description: string,
  recurrence: EventRecurrence,
  notificationId: string | null
): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO events (date, time, title, description, recurrence, notification_id)
     VALUES (?, ?, ?, ?, ?, ?);`,
    [date, time, title, description, recurrence, notificationId]
  );
  return result.lastInsertRowId;
}

export async function deleteEventRow(
  db: SQLite.SQLiteDatabase,
  id: number
): Promise<void> {
  await db.runAsync('DELETE FROM events WHERE id = ?;', [id]);
}