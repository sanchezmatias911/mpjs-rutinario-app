import { Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { habitDetailStyles } from '../../styles/screens/habitDetail.styles';
import { HabitWithStats } from '../../types/models';

interface HabitInfoCardProps {
  habit: HabitWithStats;
  priorityLabel: string;
}

const HabitInfoCard = ({ habit, priorityLabel }: HabitInfoCardProps) => {
  const { colors } = useTheme();
  const goalTitles = habit.goal_titles ?? [];

  return (
    <View
      style={[
        commonStyles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[commonStyles.sectionLabel, { color: colors.textMuted }]}>
        HÁBITO
      </Text>
      <Text style={[habitDetailStyles.title, { color: colors.text }]}>
        {habit.name}
      </Text>
      <Text
        style={[
          habitDetailStyles.description,
          { color: colors.textSecondary },
        ]}
      >
        {habit.description || 'Sin descripción cargada.'}
      </Text>
      <Text style={[habitDetailStyles.priorityText, { color: colors.primary }]}>
        Prioridad: {priorityLabel}
      </Text>
      {goalTitles.length > 0 && (
        <Text
          style={[
            habitDetailStyles.goalBadgeText,
            { color: colors.textSecondary },
          ]}
        >
          🎯 Objetivos: {goalTitles.join(', ')}
        </Text>
      )}
    </View>
  );
};

export default HabitInfoCard;