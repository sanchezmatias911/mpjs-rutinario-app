import {
    Stack,
    useFocusEffect,
    useLocalSearchParams,
    useRouter,
} from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import HabitForm from '../../components/habits/HabitForm';
import TaskCard from '../../components/task/TaskCard';
import {
    getHabitDetail,
    getHabitStatus,
    removeHabit,
    updateHabit,
} from '../../database/service/habits.service';
import {
    getTasksForHabit,
    removeTask,
    toggleTaskStatus,
} from '../../database/service/task.sevice';
import { HabitWithStats, Priority, Task } from '../../types/models';

const PRIORITY_LABEL: Record<Priority, string> = {
  1: 'Alta',
  2: 'Media',
  3: 'Baja',
};

const HabitDetailScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const habitId = Number(params.id);

  const [habit, setHabit] = useState<HabitWithStats | null>(null);
  const [history, setHistory] = useState<Task[]>([]);
  const [isEditing, setIsEditing] = useState(false);

  const loadHabit = useCallback(async () => {
    if (!habitId || Number.isNaN(habitId)) return;
    const [data, linkedTasks] = await Promise.all([
      getHabitDetail(db, habitId),
      getTasksForHabit(db, habitId),
    ]);
    setHabit(data);
    setHistory(linkedTasks);
  }, [db, habitId]);

  useFocusEffect(
    useCallback(() => {
      loadHabit();
    }, [loadHabit])
  );

  const handleUpdate = async (
    name: string,
    description: string,
    priority: Priority
  ) => {
    await updateHabit(db, habitId, name, description, priority);
    setIsEditing(false);
    await loadHabit();
  };

  const handleDelete = () => {
    Alert.alert(
      'Eliminar hábito',
      'Las tareas ya realizadas no se borrarán, solo quedarán desvinculadas.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            await removeHabit(db, habitId);
            router.back();
          },
        },
      ]
    );
  };

  const handleToggleTask = async (task: Task) => {
    await toggleTaskStatus(db, task);
    await loadHabit();
  };

  const handleDeleteTask = (id: number) => {
    Alert.alert('Eliminar tarea', '¿Seguro que deseas eliminar esta tarea?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          await removeTask(db, id);
          await loadHabit();
        },
      },
    ]);
  };

  if (!habit) {
    return (
      <View style={styles.centered}>
        <Text style={styles.notFoundText}>Hábito no encontrado.</Text>
      </View>
    );
  }

  const statusInfo = getHabitStatus(habit);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: habit.name }} />

      {isEditing ? (
        <HabitForm
          initialName={habit.name}
          initialDescription={habit.description}
          initialPriority={habit.priority}
          submitLabel="Guardar cambios"
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <>
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>HÁBITO</Text>
            <Text style={styles.title}>{habit.name}</Text>
            <Text style={styles.description}>
              {habit.description || 'Sin descripción cargada.'}
            </Text>
            <Text style={styles.priorityText}>
              Prioridad: {PRIORITY_LABEL[habit.priority]}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionLabel}>PROGRESO Y CONSTANCIA</Text>
            <Text style={styles.statusText}>{statusInfo.label}</Text>

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={[styles.statNumber, { color: '#16A34A' }]}>
                  {habit.completed_count}
                </Text>
                <Text style={styles.statLabel}>Completadas</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={[styles.statNumber, { color: '#D97706' }]}>
                  {habit.pending_count}
                </Text>
                <Text style={styles.statLabel}>Pendientes</Text>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionLabel}>HISTORIAL DE TAREAS</Text>
            {history.length === 0 ? (
              <Text style={styles.description}>
                Aún no hay tareas vinculadas a este hábito.
              </Text>
            ) : (
              history.map((task) => (
                <View key={task.id} style={styles.historyItem}>
                  <Text style={styles.historyDate}>{task.date}</Text>
                  <TaskCard
                    task={task}
                    onToggle={handleToggleTask}
                    onDelete={handleDeleteTask}
                  />
                </View>
              ))
            )}
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.button, styles.editButton]}
              onPress={() => setIsEditing(true)}
            >
              <Text style={styles.editButtonText}>Editar hábito</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.deleteButton]}
              onPress={handleDelete}
            >
              <Text style={styles.deleteButtonText}>Eliminar hábito</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  content: { padding: 16 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFoundText: { fontSize: 16, color: '#6B7280' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  title: { fontSize: 22, fontWeight: '700', color: '#111827' },
  description: {
    fontSize: 15,
    color: '#4B5563',
    marginTop: 8,
    lineHeight: 21,
  },
  priorityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1D4ED8',
    marginTop: 12,
  },
  statusText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  statsRow: { flexDirection: 'row', gap: 10 },
  statBox: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statNumber: { fontSize: 24, fontWeight: '700' },
  statLabel: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  historyItem: { marginBottom: 8 },
  historyDate: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 4,
  },
  actions: { gap: 10, marginBottom: 24 },
  button: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  editButton: { backgroundColor: '#2563EB' },
  editButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  deleteButton: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  deleteButtonText: { color: '#B91C1C', fontWeight: '700', fontSize: 15 },
});

export default HabitDetailScreen;