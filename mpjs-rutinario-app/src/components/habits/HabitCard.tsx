import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { getHabitStatus } from '../../database/service/habits.service';
import { habitCardStyles } from '../../styles/components/HabitCard.styles';
import { HabitWithStats, Priority } from '../../types/models';

interface HabitCardProps {
  habit: HabitWithStats;
  onPress: (id: number) => void;
}

const PRIORITY_META_LIGHT: Record<
  Priority,
  { label: string; color: string; bg: string }
> = {
  1: { label: 'Alta', color: '#B91C1C', bg: '#FEE2E2' },
  2: { label: 'Media', color: '#B45309', bg: '#FEF3C7' },
  3: { label: 'Baja', color: '#1D4ED8', bg: '#DBEAFE' },
};

const PRIORITY_META_DARK: Record<
  Priority,
  { label: string; color: string; bg: string }
> = {
  1: { label: 'Alta', color: '#FCA5A5', bg: '#450A0A' },
  2: { label: 'Media', color: '#FCD34D', bg: '#451A03' },
  3: { label: 'Baja', color: '#BFDBFE', bg: '#1E3A8A' },
};

const STATUS_COLORS_LIGHT = {
  active: { text: '#15803D', bg: '#DCFCE7' },
  at_risk: { text: '#B45309', bg: '#FEF3C7' },
  ignored: { text: '#B91C1C', bg: '#FEE2E2' },
  new: { text: '#4B5563', bg: '#F3F4F6' },
};

const STATUS_COLORS_DARK = {
  active: { text: '#86EFAC', bg: '#052E16' },
  at_risk: { text: '#FCD34D', bg: '#451A03' },
  ignored: { text: '#FCA5A5', bg: '#450A0A' },
  new: { text: '#CBD5E1', bg: '#334155' },
};

const HabitCard = ({ habit, onPress }: HabitCardProps) => {
  const { colors, isDark } = useTheme();
  const priorityMeta = isDark
    ? PRIORITY_META_DARK[habit.priority]
    : PRIORITY_META_LIGHT[habit.priority];
  const { status, label } = getHabitStatus(habit);
  const statusColor = isDark
    ? STATUS_COLORS_DARK[status]
    : STATUS_COLORS_LIGHT[status];

  return (
    <TouchableOpacity
      style={[
        habitCardStyles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
      onPress={() => onPress(habit.id)}
      activeOpacity={0.75}
    >
      <View style={habitCardStyles.header}>
        <Text
          style={[habitCardStyles.title, { color: colors.text }]}
          numberOfLines={1}
        >
          {habit.name}
        </Text>
        <View
          style={[
            habitCardStyles.badge,
            { backgroundColor: priorityMeta.bg },
          ]}
        >
          <Text
            style={[habitCardStyles.badgeText, { color: priorityMeta.color }]}
          >
            {priorityMeta.label}
          </Text>
        </View>
      </View>

      {habit.description.length > 0 && (
        <Text
          style={[
            habitCardStyles.description,
            { color: colors.textSecondary },
          ]}
          numberOfLines={2}
        >
          {habit.description}
        </Text>
      )}

      <View style={habitCardStyles.footer}>
        <View
          style={[
            habitCardStyles.statusBadge,
            { backgroundColor: statusColor.bg },
          ]}
        >
          <Text
            style={[habitCardStyles.statusText, { color: statusColor.text }]}
          >
            {label}
          </Text>
        </View>

        <Text
          style={[habitCardStyles.statsText, { color: colors.textSecondary }]}
        >
          ✓ {habit.completed_count} · ⏳ {habit.pending_count}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default HabitCard;