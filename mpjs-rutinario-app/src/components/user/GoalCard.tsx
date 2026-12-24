import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { goalCardStyles } from '../../styles/components/GoalCard.styles';
import { GoalWithProgress } from '../../types/models';

interface GoalCardProps {
  goal: GoalWithProgress;
  onEdit: (goal: GoalWithProgress) => void;
  onDelete: (id: number) => void;
}

const GoalCard = ({ goal, onEdit, onDelete }: GoalCardProps) => {
  const { colors } = useTheme();

  const progress =
    goal.total_tasks > 0
      ? Math.round((goal.completed_tasks / goal.total_tasks) * 100)
      : 0;

  return (
    <View
      style={[
        goalCardStyles.goalItem,
        {
          backgroundColor: colors.cardMuted,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={goalCardStyles.goalTopRow}>
        <Text
          style={[goalCardStyles.goalTitle, { color: colors.text }]}
          numberOfLines={1}
        >
          {goal.title}
        </Text>
        <View style={goalCardStyles.goalActions}>
          <TouchableOpacity onPress={() => onEdit(goal)}>
            <Text
              style={[goalCardStyles.actionText, { color: colors.primary }]}
            >
              Editar
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onDelete(goal.id)}>
            <Text
              style={[goalCardStyles.actionText, { color: colors.dangerText }]}
            >
              Quitar
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {!!goal.description && (
        <Text
          style={[
            goalCardStyles.goalDescription,
            { color: colors.textSecondary },
          ]}
        >
          {goal.description}
        </Text>
      )}

      <View
        style={[
          goalCardStyles.progressTrack,
          { backgroundColor: colors.border },
        ]}
      >
        <View
          style={[
            goalCardStyles.progressFill,
            {
              width: `${progress}%`,
              backgroundColor: colors.primary,
            },
          ]}
        />
      </View>

      <Text style={[goalCardStyles.goalMeta, { color: colors.textMuted }]}>
        {goal.habits_count} {goal.habits_count === 1 ? 'hábito' : 'hábitos'} ·{' '}
        {goal.completed_tasks}/{goal.total_tasks} tareas ({progress}%)
      </Text>
    </View>
  );
};

export default GoalCard;