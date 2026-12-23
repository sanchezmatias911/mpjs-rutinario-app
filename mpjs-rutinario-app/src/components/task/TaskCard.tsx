import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { taskCardStyles } from '../../styles/components/TaskCard.styles';
import { Task } from '../../types/models';

interface TaskCardProps {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (id: number) => void;
}

const TaskCard = ({ task, onToggle, onDelete }: TaskCardProps) => {
  const { colors, isDark } = useTheme();
  const isDone = task.is_done === 1;

  return (
    <View
      style={[
        taskCardStyles.card,
        {
          backgroundColor: isDone ? colors.cardMuted : colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <TouchableOpacity
        style={[
          taskCardStyles.checkbox,
          { borderColor: colors.primary },
          isDone && taskCardStyles.checkboxDone,
        ]}
        onPress={() => onToggle(task)}
        accessibilityLabel={
          isDone ? 'Marcar como pendiente' : 'Marcar como hecha'
        }
      >
        {isDone && <Text style={taskCardStyles.checkmark}>✓</Text>}
      </TouchableOpacity>

      <View style={taskCardStyles.content}>
        <Text
          style={[
            taskCardStyles.title,
            { color: isDone ? colors.textMuted : colors.text },
            isDone && taskCardStyles.textDone,
          ]}
        >
          {task.title}
        </Text>

        {task.description.length > 0 && (
          <Text
            style={[
              taskCardStyles.description,
              { color: isDone ? colors.textMuted : colors.textSecondary },
              isDone && taskCardStyles.textDone,
            ]}
          >
            {task.description}
          </Text>
        )}

        {task.habit_name && (
          <View
            style={[
              taskCardStyles.habitBadge,
              { backgroundColor: isDark ? '#1E3A8A' : '#EFF6FF' },
            ]}
          >
            <Text
              style={[
                taskCardStyles.habitBadgeText,
                { color: isDark ? '#BFDBFE' : '#1D4ED8' },
              ]}
            >
              Hábito: {task.habit_name}
            </Text>
          </View>
        )}
      </View>

      <TouchableOpacity
        style={taskCardStyles.deleteButton}
        onPress={() => onDelete(task.id)}
      >
        <Text
          style={[taskCardStyles.deleteText, { color: colors.dangerText }]}
        >
          Eliminar
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TaskCard;