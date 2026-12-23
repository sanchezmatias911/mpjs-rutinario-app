import * as SQLite from 'expo-sqlite';
import {
    deleteEventRow,
    findDatesWithEvents,
    findEventById,
    findEventsByDate,
    insertEvent,
} from '../../database/dao/events.dao';
import { EventRecurrence, ImportantEvent } from '../../types/models';

export async function getEventsForDate(
  db: SQLite.SQLiteDatabase,
  date: string
): Promise<ImportantEvent[]> {
  return findEventsByDate(db, date);
}

export async function getEventDates(
  db: SQLite.SQLiteDatabase
): Promise<string[]> {
  return findDatesWithEvents(db);
}

export async function addEvent(
  db: SQLite.SQLiteDatabase,
  date: string,
  time: string,
  title: string,
  description: string,
  recurrence: EventRecurrence = 'none',
  notificationId: string | null = null
): Promise<number> {
  const cleanTitle = title.trim();
  if (!cleanTitle) {
    throw new Error('El título del evento es obligatorio.');
  }
  return insertEvent(
    db,
    date,
    time.trim() || '09:00',
    cleanTitle,
    description.trim(),
    recurrence,
    notificationId
  );
}

export async function removeEvent(
  db: SQLite.SQLiteDatabase,
  id: number
): Promise<string | null> {
  const existing = await findEventById(db, id);
  await deleteEventRow(db, id);
  // Devolvemos el notification_id para poder cancelarla luego desde el servicio de notificaciones
  return existing?.notification_id ?? null;
}