import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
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
        styles.goalItem,
        {
          backgroundColor: colors.cardMuted,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={styles.goalTopRow}>
        <Text
          style={[styles.goalTitle, { color: colors.text }]}
          numberOfLines={1}
        >
          {goal.title}
        </Text>
        <View style={styles.goalActions}>
          <TouchableOpacity onPress={() => onEdit(goal)}>
            <Text style={[styles.editGoalText, { color: colors.primary }]}>
              Editar
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onDelete(goal.id)}>
            <Text
              style={[styles.deleteGoalText, { color: colors.dangerText }]}
            >
              Quitar
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {!!goal.description && (
        <Text
          style={[styles.goalDescription, { color: colors.textSecondary }]}
        >
          {goal.description}
        </Text>
      )}

      <View
        style={[styles.progressTrack, { backgroundColor: colors.border }]}
      >
        <View
          style={[
            styles.progressFill,
            {
              width: `${progress}%`,
              backgroundColor: colors.primary,
            },
          ]}
        />
      </View>

      <Text style={[styles.goalMeta, { color: colors.textMuted }]}>
        {goal.habits_count} {goal.habits_count === 1 ? 'hábito' : 'hábitos'} ·{' '}
        {goal.completed_tasks}/{goal.total_tasks} tareas ({progress}%)
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  goalItem: {
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
  },
  goalTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  goalTitle: { flex: 1, fontSize: 16, fontWeight: '700' },
  goalActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  editGoalText: { fontSize: 12, fontWeight: '600' },
  deleteGoalText: { fontSize: 12, fontWeight: '600' },
  goalDescription: { fontSize: 13, marginTop: 4, lineHeight: 18 },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 10,
    marginBottom: 6,
  },
  progressFill: { height: '100%', borderRadius: 4 },
  goalMeta: { fontSize: 12, fontWeight: '500' },
});

export default GoalCard;