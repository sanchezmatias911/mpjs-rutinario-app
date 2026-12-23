import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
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
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
        TAREAS DE HOY
      </Text>
      <Text style={[styles.dateText, { color: colors.textSecondary }]}>
        {formatReadableDate(todayISO)}
      </Text>

      <View style={styles.statsRow}>
        <View style={[styles.statBox, { backgroundColor: colors.cardMuted }]}>
          <Text style={[styles.statNumber, { color: colors.text }]}>
            {summary.total}
          </Text>
          <Text style={[styles.statLabel, { color: colors.textMuted }]}>
            Total
          </Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: colors.cardMuted }]}>
          <Text style={[styles.statNumber, { color: '#16A34A' }]}>
            {summary.done}
          </Text>
          <Text style={[styles.statLabel, { color: colors.textMuted }]}>
            Hechas
          </Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: colors.cardMuted }]}>
          <Text style={[styles.statNumber, { color: '#D97706' }]}>
            {summary.pending}
          </Text>
          <Text style={[styles.statLabel, { color: colors.textMuted }]}>
            Pendientes
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.ctaButton, { backgroundColor: colors.primary }]}
        onPress={onGoToToday}
      >
        <Text style={[styles.ctaButtonText, { color: colors.primaryText }]}>
          Ir a las tareas de hoy
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  dateText: {
    fontSize: 15,
    textTransform: 'capitalize',
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    marginHorizontal: 4,
  },
  statNumber: { fontSize: 22, fontWeight: '700' },
  statLabel: { fontSize: 12, marginTop: 2 },
  ctaButton: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  ctaButtonText: { fontWeight: '700', fontSize: 15 },
});

export default TodaySummaryCard;