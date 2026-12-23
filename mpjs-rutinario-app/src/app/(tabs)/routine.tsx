import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
import { getTaskDates } from '../../database/service/task.sevice';
import { getTodayISO } from '../../utils/date';

const RoutineScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();
  const [datesWithTasks, setDatesWithTasks] = useState<string[]>([]);
  const todayISO = getTodayISO();

  const loadDates = useCallback(async () => {
    const dates = await getTaskDates(db);
    setDatesWithTasks(dates);
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      loadDates();
    }, [loadDates])
  );

  const markedDates = useMemo(() => {
    const marks: Record<
      string,
      { marked?: boolean; dotColor?: string; selected?: boolean; selectedColor?: string }
    > = {};

    datesWithTasks.forEach((date) => {
      marks[date] = { marked: true, dotColor: '#2563EB' };
    });

    marks[todayISO] = {
      ...marks[todayISO],
      selected: true,
      selectedColor: '#2563EB',
    };

    return marks;
  }, [datesWithTasks, todayISO]);

  const handleDayPress = (day: DateData) => {
    router.push(`/day/${day.dateString}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>
        Selecciona un día para ver o cargar sus tareas.
      </Text>
      <View style={styles.calendarCard}>
        <Calendar
          markedDates={markedDates}
          onDayPress={handleDayPress}
          theme={{
            todayTextColor: '#2563EB',
            arrowColor: '#2563EB',
            dotColor: '#2563EB',
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 16,
  },
  hint: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 12,
  },
  calendarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
});

export default RoutineScreen;