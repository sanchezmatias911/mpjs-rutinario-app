import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
import EventCard from '../../components/events/EventCard';
import EventFormModal from '../../components/events/EventFormModal';
import {
  addEvent,
  getEventDates,
  getEventsForDate,
  removeEvent,
} from '../../database/service/events.service';
import {
  cancelEventNotification,
  scheduleEventNotification,
} from '../../services/notifications';
import { EventRecurrence, ImportantEvent } from '../../types/models';
import { formatReadableDate, getTodayISO } from '../../utils/date';

const EventsScreen = () => {
  const db = useSQLiteContext();
  const [selectedDate, setSelectedDate] = useState(getTodayISO());
  const [events, setEvents] = useState<ImportantEvent[]>([]);
  const [eventDates, setEventDates] = useState<string[]>([]);
  const [modalVisible, setModalVisible] = useState(false);

  const loadData = useCallback(async () => {
    const [dayEvents, allDates] = await Promise.all([
      getEventsForDate(db, selectedDate),
      getEventDates(db),
    ]);
    setEvents(dayEvents);
    setEventDates(allDates);
  }, [db, selectedDate]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const markedDates = useMemo(() => {
    const marks: Record<
      string,
      {
        marked?: boolean;
        dotColor?: string;
        selected?: boolean;
        selectedColor?: string;
      }
    > = {};

    eventDates.forEach((date) => {
      marks[date] = { marked: true, dotColor: '#16A34A' };
    });

    marks[selectedDate] = {
      ...marks[selectedDate],
      selected: true,
      selectedColor: '#2563EB',
    };

    return marks;
  }, [eventDates, selectedDate]);

  const handleDayPress = (day: DateData) => {
    setSelectedDate(day.dateString);
  };

  const handleAddEvent = async (
    title: string,
    description: string,
    time: string,
    recurrence: EventRecurrence
  ) => {
    const notificationId = await scheduleEventNotification(
      title,
      description,
      selectedDate,
      time,
      recurrence
    );
    await addEvent(
      db,
      selectedDate,
      time,
      title,
      description,
      recurrence,
      notificationId
    );
    await loadData();
  };

  const handleDeleteEvent = (id: number) => {
    Alert.alert(
      'Eliminar evento',
      'También se cancelará la notificación programada.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            const notificationId = await removeEvent(db, id);
            await cancelEventNotification(notificationId);
            await loadData();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.calendarCard}>
        <Calendar
          markedDates={markedDates}
          onDayPress={handleDayPress}
          theme={{
            todayTextColor: '#2563EB',
            arrowColor: '#2563EB',
          }}
        />
      </View>

      <Text style={styles.dateTitle}>{formatReadableDate(selectedDate)}</Text>

      <FlatList
        data={events}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <EventCard event={item} onDelete={handleDeleteEvent} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Sin eventos para este día</Text>
            <Text style={styles.emptySubtitle}>
              Toca "+ Nuevo evento" para agendar un recordatorio.
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.fabText}>+ Nuevo evento</Text>
      </TouchableOpacity>

      <EventFormModal
        visible={modalVisible}
        date={selectedDate}
        onClose={() => setModalVisible(false)}
        onSubmit={handleAddEvent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', padding: 16 },
  calendarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 14,
  },
  dateTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
    textTransform: 'capitalize',
    marginBottom: 10,
  },
  listContent: { paddingBottom: 90 },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  emptyTitle: { fontSize: 15, fontWeight: '600', color: '#111827' },
  emptySubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    backgroundColor: '#2563EB',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 28,
    elevation: 4,
  },
  fabText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});

export default EventsScreen;