import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { todaySummaryCardStyles } from '../../styles/components/TodaySummaryCard.styles';
import { formatReadableDate } from '../../utils/date';

interface TodaySummaryCardProps {
  todayISO: string;
  summary: {
    total: number;
    done: number;
    pending: number;
  };
  onGoToToday: () => void;
}

const TodaySummaryCard = ({
  todayISO,
  summary,
  onGoToToday,
}: TodaySummaryCardProps) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        commonStyles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[commonStyles.sectionLabel, { color: colors.textMuted }]}>
        TAREAS DE HOY
      </Text>
      <Text
        style={[
          todaySummaryCardStyles.dateText,
          { color: colors.textSecondary },
        ]}
      >
        {formatReadableDate(todayISO)}
      </Text>

      <View style={commonStyles.statsRow}>
        <View
          style={[
            commonStyles.statBox,
            { backgroundColor: colors.cardMuted },
          ]}
        >
          <Text style={[commonStyles.statNumber, { color: colors.text }]}>
            {summary.total}
          </Text>
          <Text style={[commonStyles.statLabel, { color: colors.textMuted }]}>
            Total
          </Text>
        </View>
        <View
          style={[
            commonStyles.statBox,
            { backgroundColor: colors.cardMuted },
          ]}
        >
          <Text style={[commonStyles.statNumber, { color: '#16A34A' }]}>
            {summary.done}
          </Text>
          <Text style={[commonStyles.statLabel, { color: colors.textMuted }]}>
            Hechas
          </Text>
        </View>
        <View
          style={[
            commonStyles.statBox,
            { backgroundColor: colors.cardMuted },
          ]}
        >
          <Text style={[commonStyles.statNumber, { color: '#D97706' }]}>
            {summary.pending}
          </Text>
          <Text style={[commonStyles.statLabel, { color: colors.textMuted }]}>
            Pendientes
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={[
          todaySummaryCardStyles.ctaButton,
          { backgroundColor: colors.primary },
        ]}
        onPress={onGoToToday}
      >
        <Text
          style={[
            todaySummaryCardStyles.ctaButtonText,
            { color: colors.primaryText },
          ]}
        >
          Ir a las tareas de hoy
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TodaySummaryCard;