import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useMemo, useState } from 'react';
import { Alert, FlatList, Text, View } from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
import EmptyState from '../../components/common/EmptyState';
import FloatingActionButton from '../../components/common/FloatingActionButton';
import EventCard from '../../components/events/EventCard';
import EventFormModal from '../../components/events/EventFormModal';
import { useTheme } from '../../context/ThemeContext';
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
import { commonStyles } from '../../styles/common.styles';
import { EventRecurrence, ImportantEvent } from '../../types/models';
import { formatReadableDate, getTodayISO } from '../../utils/date';

const EventsScreen = () => {
  const db = useSQLiteContext();
  const { colors, isDark } = useTheme();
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
      selectedColor: colors.primary,
    };

    return marks;
  }, [eventDates, selectedDate, colors.primary]);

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
    <View
      style={[
        commonStyles.screenContainer,
        { backgroundColor: colors.background },
      ]}
    >
      <View
        style={[
          commonStyles.calendarCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Calendar
          key={isDark ? 'dark' : 'light'}
          markedDates={markedDates}
          onDayPress={handleDayPress}
          theme={{
            calendarBackground: colors.card,
            dayTextColor: colors.text,
            monthTextColor: colors.text,
            textSectionTitleColor: colors.textMuted,
            todayTextColor: colors.primary,
            arrowColor: colors.primary,
            textDisabledColor: colors.textMuted,
          }}
        />
      </View>

      <Text style={[commonStyles.dateTitle, { color: colors.textSecondary }]}>
        {formatReadableDate(selectedDate)}
      </Text>

      <FlatList
        data={events}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={commonStyles.listContent}
        renderItem={({ item }) => (
          <EventCard event={item} onDelete={handleDeleteEvent} />
        )}
        ListEmptyComponent={
          <EmptyState
            title="Sin eventos para este día"
            subtitle='Toca "+ Nuevo evento" para agendar un recordatorio.'
          />
        }
      />

      <FloatingActionButton
        label="+ Nuevo evento"
        onPress={() => setModalVisible(true)}
      />

      <EventFormModal
        visible={modalVisible}
        date={selectedDate}
        onClose={() => setModalVisible(false)}
        onSubmit={handleAddEvent}
      />
    </View>
  );
};

export default EventsScreen;