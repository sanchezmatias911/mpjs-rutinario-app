import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { taskCardStyles } from '../../styles/components/TaskCard.styles';
import { Task } from '../../types/models';

interface TaskCardProps {
  task: Task;
  onToggle: (task: Task) => void;
  onEdit?: (task: Task) => void;
  onDelete: (id: number) => void;
}

const TaskCard = ({ task, onToggle, onEdit, onDelete }: TaskCardProps) => {
  const { colors, isDark } = useTheme();
  const isDone = task.is_done === 1;
  const habitNames = task.habit_names ?? [];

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

        {habitNames.length > 0 && (
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 6,
              marginTop: 8,
            }}
          >
            {habitNames.map((name, index) => (
              <View
                key={`${name}-${index}`}
                style={[
                  taskCardStyles.habitBadge,
                  {
                    backgroundColor: isDark ? '#1E3A8A' : '#EFF6FF',
                    marginTop: 0,
                  },
                ]}
              >
                <Text
                  style={[
                    taskCardStyles.habitBadgeText,
                    { color: isDark ? '#BFDBFE' : '#1D4ED8' },
                  ]}
                >
                  {name}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={{ alignItems: 'flex-end', gap: 6, paddingLeft: 10 }}>
        {onEdit && (
          <TouchableOpacity
            style={{ paddingVertical: 2 }}
            onPress={() => onEdit(task)}
          >
            <Text
              style={[taskCardStyles.deleteText, { color: colors.primary }]}
            >
              Editar
            </Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={{ paddingVertical: 2 }}
          onPress={() => onDelete(task.id)}
        >
          <Text
            style={[taskCardStyles.deleteText, { color: colors.dangerText }]}
          >
            Eliminar
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TaskCard;