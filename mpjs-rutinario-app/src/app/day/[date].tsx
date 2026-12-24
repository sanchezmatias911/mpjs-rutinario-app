import { Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import EmptyState from '../../components/common/EmptyState';
import FloatingActionButton from '../../components/common/FloatingActionButton';
import TaskFilterTabs from '../../components/common/TaskFilterTabs';
import TaskCard from '../../components/task/TaskCard';
import TaskFormModal from '../../components/task/TaskFormModal';
import { useServices } from '../../context/ServicesContext';
import { useTheme } from '../../context/ThemeContext';
import { useTasksManager } from '../../hooks/useTaskManager';
import { commonStyles } from '../../styles/common.styles';
import { Habit, Task } from '../../types/models';
import { formatReadableDate, getTodayISO, isPastDate } from '../../utils/date';

const DayTasksScreen = () => {
  const { habits: habitService } = useServices();
  const { colors } = useTheme();
  const params = useLocalSearchParams<{ date?: string }>();
  const date = typeof params.date === 'string' ? params.date : getTodayISO();
  const isPast = isPastDate(date);

  const [habits, setHabits] = useState<Habit[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const {
    activeTab,
    setActiveTab,
    pendingCount,
    doneCount,
    filteredTasks,
    loadTasks,
    handleAddTask,
    handleUpdateTask,
    handleToggleTask,
    handleDeleteTask,
  } = useTasksManager(date);

  const loadHabits = useCallback(async () => {
    const allHabits = await habitService.listHabits();
    setHabits(allHabits);
  }, [habitService]);

  useFocusEffect(
    useCallback(() => {
      loadTasks();
      loadHabits();
    }, [loadTasks, loadHabits])
  );

  const openNewTask = () => {
    if (isPast) return;
    setEditingTask(null);
    setModalVisible(true);
  };

  const openEditTask = (task: Task) => {
    setEditingTask(task);
    setModalVisible(true);
  };

  const handleSaveTask = async (
    title: string,
    description: string,
    habitIds: number[]
  ) => {
    if (editingTask) {
      await handleUpdateTask(editingTask.id, title, description, habitIds);
    } else {
      await handleAddTask(title, description, habitIds);
    }
  };

  return (
    <View
      style={[
        commonStyles.screenContainer,
        { backgroundColor: colors.background },
      ]}
    >
      <Stack.Screen options={{ title: date }} />

      <Text style={[commonStyles.dateTitle, { color: colors.textSecondary }]}>
        {formatReadableDate(date)}
      </Text>

      <TaskFilterTabs
        activeTab={activeTab}
        pendingCount={pendingCount}
        doneCount={doneCount}
        onChange={setActiveTab}
      />

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={commonStyles.listContent}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onToggle={handleToggleTask}
            onEdit={openEditTask}
            onDelete={handleDeleteTask}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            title={
              activeTab === 'pending'
                ? 'No hay tareas pendientes'
                : 'Todavía no completaste tareas'
            }
            subtitle={
              activeTab === 'pending'
                ? isPast
                  ? 'No se pueden agregar tareas en días anteriores a hoy.'
                  : 'Toca "+ Nueva tarea" para agregar una.'
                : 'Marca una tarea como hecha para verla aquí.'
            }
          />
        }
      />

      {!isPast && (
        <FloatingActionButton label="+ Nueva tarea" onPress={openNewTask} />
      )}

      <TaskFormModal
        visible={modalVisible}
        habits={habits}
        editingTask={editingTask}
        onClose={() => setModalVisible(false)}
        onSubmit={handleSaveTask}
      />
    </View>
  );
};

export default DayTasksScreen;