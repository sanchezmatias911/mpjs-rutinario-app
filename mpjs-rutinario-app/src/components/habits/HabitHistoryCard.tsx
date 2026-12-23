import { Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { habitDetailStyles } from '../../styles/screens/habitDetail.styles';
import { Task } from '../../types/models';
import TaskCard from '../task/TaskCard';

interface HabitHistoryCardProps {
  history: Task[];
  onToggleTask: (task: Task) => void;
  onDeleteTask: (id: number) => void;
}

const HabitHistoryCard = ({
  history,
  onToggleTask,
  onDeleteTask,
}: HabitHistoryCardProps) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        commonStyles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[commonStyles.sectionLabel, { color: colors.textMuted }]}>
        HISTORIAL DE TAREAS
      </Text>
      {history.length === 0 ? (
        <Text
          style={[
            habitDetailStyles.description,
            { color: colors.textSecondary },
          ]}
        >
          Aún no hay tareas vinculadas a este hábito.
        </Text>
      ) : (
        history.map((task) => (
          <View key={task.id} style={habitDetailStyles.historyItem}>
            <Text
              style={[
                habitDetailStyles.historyDate,
                { color: colors.textMuted },
              ]}
            >
              {task.date}
            </Text>
            <TaskCard
              task={task}
              onToggle={onToggleTask}
              onDelete={onDeleteTask}
            />
          </View>
        ))
      )}
    </View>
  );
};

export default HabitHistoryCard;