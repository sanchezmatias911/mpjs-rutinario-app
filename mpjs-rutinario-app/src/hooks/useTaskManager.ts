import { useCallback, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { TaskFilter } from '../components/common/TaskFilterTabs';
import { useServices } from '../context/ServicesContext';
import { Task } from '../types/models';

export const useTasksManager = (
  date: string,
  onAfterChange?: () => Promise<void>
) => {
  const { tasks: taskService } = useServices();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeTab, setActiveTab] = useState<TaskFilter>('pending');

  const loadTasks = useCallback(async () => {
    const dayTasks = await taskService.getTasksForDate(date);
    setTasks(dayTasks);
  }, [taskService, date]);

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

  const refresh = useCallback(async () => {
    await loadTasks();
    if (onAfterChange) {
      await onAfterChange();
    }
  }, [loadTasks, onAfterChange]);

  const handleAddTask = async (
    title: string,
    description: string,
    habitIds: number[] = []
  ) => {
    await taskService.addTask(date, title, description, habitIds);
    await refresh();
  };

  const handleUpdateTask = async (
    id: number,
    title: string,
    description: string,
    habitIds: number[] = []
  ) => {
    await taskService.updateTask(id, title, description, habitIds);
    await refresh();
  };

  const handleToggleTask = async (task: Task) => {
    await taskService.toggleTaskStatus(task);
    await refresh();
  };

  const handleDeleteTask = (id: number) => {
    Alert.alert('Eliminar tarea', '¿Seguro que deseas eliminar esta tarea?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          await taskService.removeTask(id);
          await refresh();
        },
      },
    ]);
  };

  return {
    tasks,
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
  };
};