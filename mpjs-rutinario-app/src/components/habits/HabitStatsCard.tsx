import { Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { habitDetailStyles } from '../../styles/screens/habitDetail.styles';
import { HabitWithStats } from '../../types/models';

interface HabitStatsCardProps {
  habit: HabitWithStats;
  statusLabel: string;
}

const HabitStatsCard = ({ habit, statusLabel }: HabitStatsCardProps) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        commonStyles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[commonStyles.sectionLabel, { color: colors.textMuted }]}>
        PROGRESO Y CONSTANCIA
      </Text>
      <Text style={[habitDetailStyles.statusText, { color: colors.text }]}>
        {statusLabel}
      </Text>

      <View style={commonStyles.statsRow}>
        <View
          style={[commonStyles.statBox, { backgroundColor: colors.cardMuted }]}
        >
          <Text style={[commonStyles.statNumber, { color: '#16A34A' }]}>
            {habit.completed_count}
          </Text>
          <Text style={[commonStyles.statLabel, { color: colors.textMuted }]}>
            Completadas
          </Text>
        </View>
        <View
          style={[commonStyles.statBox, { backgroundColor: colors.cardMuted }]}
        >
          <Text style={[commonStyles.statNumber, { color: '#D97706' }]}>
            {habit.pending_count}
          </Text>
          <Text style={[commonStyles.statLabel, { color: colors.textMuted }]}>
            Pendientes
          </Text>
        </View>
      </View>
    </View>
  );
};

export default HabitStatsCard;