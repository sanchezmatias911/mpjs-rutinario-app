import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getHabitStatus } from '../../database/service/habits.service';
import { HabitWithStats, Priority } from '../../types/models';

interface HabitCardProps {
  habit: HabitWithStats;
  onPress: (id: number) => void;
}

const PRIORITY_META: Record<Priority, { label: string; color: string; bg: string }> = {
  1: { label: 'Alta', color: '#B91C1C', bg: '#FEE2E2' },
  2: { label: 'Media', color: '#B45309', bg: '#FEF3C7' },
  3: { label: 'Baja', color: '#1D4ED8', bg: '#DBEAFE' },
};

const STATUS_COLORS = {
  active: { text: '#15803D', bg: '#DCFCE7' },
  at_risk: { text: '#B45309', bg: '#FEF3C7' },
  ignored: { text: '#B91C1C', bg: '#FEE2E2' },
  new: { text: '#4B5563', bg: '#F3F4F6' },
};

const HabitCard = ({ habit, onPress }: HabitCardProps) => {
  const priorityMeta = PRIORITY_META[habit.priority];
  const { status, label } = getHabitStatus(habit);
  const statusColor = STATUS_COLORS[status];

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(habit.id)}
      activeOpacity={0.75}
    >
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {habit.name}
        </Text>
        <View style={[styles.badge, { backgroundColor: priorityMeta.bg }]}>
          <Text style={[styles.badgeText, { color: priorityMeta.color }]}>
            {priorityMeta.label}
          </Text>
        </View>
      </View>

      {habit.description.length > 0 && (
        <Text style={styles.description} numberOfLines={2}>
          {habit.description}
        </Text>
      )}

      <View style={styles.footer}>
        <View style={[styles.statusBadge, { backgroundColor: statusColor.bg }]}>
          <Text style={[styles.statusText, { color: statusColor.text }]}>
            {label}
          </Text>
        </View>

        <Text style={styles.statsText}>
          ✓ {habit.completed_count} · ⏳ {habit.pending_count}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    color: '#4B5563',
    marginTop: 6,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statsText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
});

export default HabitCard;