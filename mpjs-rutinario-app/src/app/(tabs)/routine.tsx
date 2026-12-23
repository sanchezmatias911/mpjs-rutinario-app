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
import TaskCard from '../../components/task/TaskCard';
import TaskFormModal from '../../components/task/TaskFormModal';
import { useTheme } from '../../context/ThemeContext';
import { listHabits } from '../../database/service/habits.service';
import {
  addTask,
  getTaskDates,
  getTasksForDate,
  removeTask,
  toggleTaskStatus,
} from '../../database/service/task.sevice';
import { Habit, Task } from '../../types/models';
import { formatReadableDate, getTodayISO } from '../../utils/date';

const RoutineScreen = () => {
  const db = useSQLiteContext();
  const { colors, isDark } = useTheme();
  const [selectedDate, setSelectedDate] = useState(getTodayISO());
  const [datesWithTasks, setDatesWithTasks] = useState<string[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [modalVisible, setModalVisible] = useState(false);

  const loadData = useCallback(async () => {
    const [dates, dayTasks, allHabits] = await Promise.all([
      getTaskDates(db),
      getTasksForDate(db, selectedDate),
      listHabits(db),
    ]);
    setDatesWithTasks(dates);
    setTasks(dayTasks);
    setHabits(allHabits);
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

    datesWithTasks.forEach((date) => {
      marks[date] = { marked: true, dotColor: colors.primary };
    });

    marks[selectedDate] = {
      ...marks[selectedDate],
      selected: true,
      selectedColor: colors.primary,
    };

    return marks;
  }, [datesWithTasks, selectedDate, colors.primary]);

  const handleDayPress = (day: DateData) => {
    setSelectedDate(day.dateString);
  };

  const handleAddTask = async (
    title: string,
    description: string,
    habitId: number | null
  ) => {
    await addTask(db, selectedDate, title, description, habitId);
    await loadData();
  };

  const handleToggleTask = async (task: Task) => {
    await toggleTaskStatus(db, task);
    await loadData();
  };

  const handleDeleteTask = (id: number) => {
    Alert.alert('Eliminar tarea', '¿Seguro que deseas eliminar esta tarea?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          await removeTask(db, id);
          await loadData();
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.calendarCard,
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
            dotColor: colors.primary,
            textDisabledColor: colors.textMuted,
          }}
        />
      </View>

      <Text style={[styles.dateTitle, { color: colors.textSecondary }]}>
        {formatReadableDate(selectedDate)}
      </Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
          />
        )}
        ListEmptyComponent={
          <View
            style={[
              styles.emptyBox,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No hay tareas para este día
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textMuted }]}>
              Toca "+ Nueva tarea" para empezar a organizarte.
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => setModalVisible(true)}
      >
        <Text style={[styles.fabText, { color: colors.primaryText }]}>
          + Nueva tarea
        </Text>
      </TouchableOpacity>

      <TaskFormModal
        visible={modalVisible}
        habits={habits}
        onClose={() => setModalVisible(false)}
        onSubmit={handleAddTask}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  calendarCard: {
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    marginBottom: 14,
  },
  dateTitle: {
    fontSize: 15,
    fontWeight: '600',
    textTransform: 'capitalize',
    marginBottom: 10,
  },
  listContent: { paddingBottom: 90 },
  emptyBox: {
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
  },
  emptyTitle: { fontSize: 15, fontWeight: '600' },
  emptySubtitle: {
    fontSize: 13,
    marginTop: 4,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 28,
    elevation: 4,
  },
  fabText: { fontWeight: '700', fontSize: 15 },
});

export default RoutineScreen;