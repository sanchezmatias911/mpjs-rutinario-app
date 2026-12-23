import { Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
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

type TaskFilter = 'pending' | 'done';

const DayTasksScreen = () => {
  const db = useSQLiteContext();
  const { colors } = useTheme();
  const params = useLocalSearchParams<{ date?: string }>();
  const date = typeof params.date === 'string' ? params.date : getTodayISO();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<TaskFilter>('pending');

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

  const pendingCount = useMemo(
    () => tasks.filter((t) => t.is_done === 0).length,
    [tasks]
  );
  const doneCount = useMemo(
    () => tasks.filter((t) => t.is_done === 1).length,
    [tasks]
  );

  const filteredTasks = useMemo(
    () =>
      tasks.filter((t) =>
        activeTab === 'pending' ? t.is_done === 0 : t.is_done === 1
      ),
    [tasks, activeTab]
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

      <View
        style={[
          styles.segmentedBox,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.segmentButton,
            activeTab === 'pending' && { backgroundColor: colors.primary },
          ]}
          onPress={() => setActiveTab('pending')}
        >
          <Text
            style={[
              styles.segmentText,
              {
                color:
                  activeTab === 'pending'
                    ? colors.primaryText
                    : colors.textSecondary,
              },
            ]}
          >
            Pendientes ({pendingCount})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.segmentButton,
            activeTab === 'done' && { backgroundColor: '#16A34A' },
          ]}
          onPress={() => setActiveTab('done')}
        >
          <Text
            style={[
              styles.segmentText,
              {
                color: activeTab === 'done' ? '#FFFFFF' : colors.textSecondary,
              },
            ]}
          >
            Hechas ({doneCount})
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredTasks}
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
              {activeTab === 'pending'
                ? 'No hay tareas pendientes'
                : 'Todavía no completaste tareas'}
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textMuted }]}>
              {activeTab === 'pending'
                ? 'Toca "+ Nueva tarea" para agregar una.'
                : 'Marca una tarea como hecha para verla aquí.'}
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
  dateTitle: {
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'capitalize',
    marginBottom: 12,
  },
  segmentedBox: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 4,
    marginBottom: 14,
    gap: 6,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  segmentText: {
    fontSize: 14,
    fontWeight: '700',
  },
  listContent: { paddingBottom: 90 },
  emptyBox: {
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    marginTop: 8,
  },
  emptyTitle: { fontSize: 16, fontWeight: '600' },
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

export default DayTasksScreen;