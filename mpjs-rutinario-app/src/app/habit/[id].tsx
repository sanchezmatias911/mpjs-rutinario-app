import {
    Stack,
    useFocusEffect,
    useLocalSearchParams,
    useRouter,
} from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import HabitForm from '../../components/habits/HabitForm';
import HabitHistoryCard from '../../components/habits/HabitHistoryCard';
import HabitInfoCard from '../../components/habits/HabitInfoCard';
import HabitStatsCard from '../../components/habits/HabitStatsCard';
import { useTheme } from '../../context/ThemeContext';
import { listGoals } from '../../database/service/goals.service';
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
import { commonStyles } from '../../styles/common.styles';
import { habitDetailStyles } from '../../styles/screens/habitDetail.styles';
import { Goal, HabitWithStats, Priority, Task } from '../../types/models';

const PRIORITY_LABEL: Record<Priority, string> = {
  1: 'Alta',
  2: 'Media',
  3: 'Baja',
};

const HabitDetailScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();
  const { colors } = useTheme();
  const params = useLocalSearchParams<{ id?: string }>();
  const habitId = Number(params.id);

  const [habit, setHabit] = useState<HabitWithStats | null>(null);
  const [history, setHistory] = useState<Task[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isEditing, setIsEditing] = useState(false);

  const loadHabit = useCallback(async () => {
    if (!habitId || Number.isNaN(habitId)) return;
    const [data, linkedTasks, allGoals] = await Promise.all([
      getHabitDetail(db, habitId),
      getTasksForHabit(db, habitId),
      listGoals(db),
    ]);
    setHabit(data);
    setHistory(linkedTasks);
    setGoals(allGoals);
  }, [db, habitId]);

  useFocusEffect(
    useCallback(() => {
      loadHabit();
    }, [loadHabit])
  );

  const handleUpdate = async (
    name: string,
    description: string,
    priority: Priority,
    goalIds: number[]
  ) => {
    await updateHabit(db, habitId, name, description, priority, goalIds);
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
      <View
        style={[
          habitDetailStyles.centered,
          { backgroundColor: colors.background },
        ]}
      >
        <Text
          style={[habitDetailStyles.notFoundText, { color: colors.textMuted }]}
        >
          Hábito no encontrado.
        </Text>
      </View>
    );
  }

  const statusInfo = getHabitStatus(habit);

  return (
    <ScrollView
      style={[
        commonStyles.scrollContainer,
        { backgroundColor: colors.background },
      ]}
      contentContainerStyle={commonStyles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <Stack.Screen options={{ title: habit.name }} />

      {isEditing ? (
        <HabitForm
          initialName={habit.name}
          initialDescription={habit.description}
          initialPriority={habit.priority}
          initialGoalIds={habit.goal_ids ?? []}
          goals={goals}
          submitLabel="Guardar cambios"
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <>
          <HabitInfoCard
            habit={habit}
            priorityLabel={PRIORITY_LABEL[habit.priority]}
          />

          <HabitStatsCard habit={habit} statusLabel={statusInfo.label} />

          <HabitHistoryCard
            history={history}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />

          <View style={habitDetailStyles.actions}>
            <TouchableOpacity
              style={[
                habitDetailStyles.button,
                { backgroundColor: colors.primary },
              ]}
              onPress={() => setIsEditing(true)}
            >
              <Text
                style={[
                  habitDetailStyles.buttonText,
                  { color: colors.primaryText },
                ]}
              >
                Editar hábito
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                habitDetailStyles.button,
                habitDetailStyles.deleteButton,
                {
                  backgroundColor: colors.dangerBg,
                  borderColor: colors.dangerBorder,
                },
              ]}
              onPress={handleDelete}
            >
              <Text
                style={[
                  habitDetailStyles.buttonText,
                  { color: colors.dangerText },
                ]}
              >
                Eliminar hábito
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </ScrollView>
  );
};

export default HabitDetailScreen;