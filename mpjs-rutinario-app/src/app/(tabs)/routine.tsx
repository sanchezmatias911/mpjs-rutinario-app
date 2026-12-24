import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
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

const RoutineScreen = () => {
  const { tasks: taskService, habits: habitService } = useServices();
  const { colors, isDark } = useTheme();
  const [selectedDate, setSelectedDate] = useState(getTodayISO());
  const [datesWithTasks, setDatesWithTasks] = useState<string[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const isPast = isPastDate(selectedDate);

  const loadMeta = useCallback(async () => {
    const [dates, allHabits] = await Promise.all([
      taskService.getTaskDates(),
      habitService.listHabits(),
    ]);
    setDatesWithTasks(dates);
    setHabits(allHabits);
  }, [taskService, habitService]);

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
  } = useTasksManager(selectedDate, loadMeta);

  useFocusEffect(
    useCallback(() => {
      loadTasks();
      loadMeta();
    }, [loadTasks, loadMeta])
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
            dotColor: colors.primary,
            textDisabledColor: colors.textMuted,
          }}
        />
      </View>

      <Text style={[commonStyles.dateTitle, { color: colors.textSecondary }]}>
        {formatReadableDate(selectedDate)}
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
                  : 'Toca "+ Nueva tarea" para empezar a organizarte.'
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

export default RoutineScreen;