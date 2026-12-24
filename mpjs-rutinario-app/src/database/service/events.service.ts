import { EventRecurrence, ImportantEvent } from '../../types/models';
import { EventRepository } from '../repositories/types';

export const createEventService = (repo: EventRepository) => ({
  getEventsForDate: (date: string): Promise<ImportantEvent[]> =>
    repo.findByDate(date),

  getEventDates: (): Promise<string[]> => repo.findDatesWithEvents(),

  addEvent: async (
    date: string,
    time: string,
    title: string,
    description: string,
    recurrence: EventRecurrence = 'none',
    notificationId: string | null = null
  ): Promise<number> => {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      throw new Error('El título del evento es obligatorio.');
    }
    return repo.insert(
      date,
      time.trim() || '09:00',
      cleanTitle,
      description.trim(),
      recurrence,
      notificationId
    );
  },

  removeEvent: async (id: number): Promise<string | null> => {
    const existing = await repo.findById(id);
    await repo.delete(id);
    // Devolvemos el notification_id para poder cancelarla luego desde el servicio de notificaciones
    return existing?.notification_id ?? null;
  },
});

export type EventService = ReturnType<typeof createEventService>;