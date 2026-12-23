import { Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import TaskCard from '../../components/task/TaskCard';
import TaskFormModal from '../../components/task/TaskFormModal';
import { useTheme } from '../../context/ThemeContext';
import { listHabits } from '../../database/service/habits.service';
import {
    addTask,
    getTasksForDate,
    removeTask,
    toggleTaskStatus,
} from '../../database/service/task.sevice';
import { Habit, Task } from '../../types/models';
import { formatReadableDate, getTodayISO } from '../../utils/date';

const DayTasksScreen = () => {
  const db = useSQLiteContext();
  const { colors } = useTheme();
  const params = useLocalSearchParams<{ date?: string }>();
  const date = typeof params.date === 'string' ? params.date : getTodayISO();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [modalVisible, setModalVisible] = useState(false);

  const loadData = useCallback(async () => {
    const [dayTasks, allHabits] = await Promise.all([
      getTasksForDate(db, date),
      listHabits(db),
    ]);
    setTasks(dayTasks);
    setHabits(allHabits);
  }, [db, date]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const handleAddTask = async (
    title: string,
    description: string,
    habitId: number | null
  ) => {
    await addTask(db, date, title, description, habitId);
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
      <Stack.Screen options={{ title: date }} />

      <Text style={[styles.dateTitle, { color: colors.textSecondary }]}>
        {formatReadableDate(date)}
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
              Toca el botón "+ Nueva tarea" para empezar a organizarte.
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
  container: { flex: 1, backgroundColor: '#F3F4F6', padding: 16 },
  dateTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    textTransform: 'capitalize',
    marginBottom: 12,
  },
  listContent: { paddingBottom: 90 },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginTop: 12,
  },
  emptyTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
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

export default DayTasksScreen;