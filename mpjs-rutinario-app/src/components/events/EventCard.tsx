import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { EventRecurrence, ImportantEvent } from '../../types/models';

interface EventCardProps {
  event: ImportantEvent;
  onDelete: (id: number) => void;
}

const RECURRENCE_LABEL: Record<EventRecurrence, string> = {
  none: '',
  daily: ' · Diaria',
  weekly: ' · Semanal',
};

const EventCard = ({ event, onDelete }: EventCardProps) => {
  const { colors, isDark } = useTheme();
  const recurrenceText = RECURRENCE_LABEL[event.recurrence ?? 'none'];

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View
        style={[
          styles.timeBadge,
          { backgroundColor: isDark ? '#1E3A8A' : '#EFF6FF' },
        ]}
      >
        <Text
          style={[
            styles.timeText,
            { color: isDark ? '#BFDBFE' : '#1D4ED8' },
          ]}
        >
          {event.time}
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          {event.title}
        </Text>
        {event.description.length > 0 && (
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            {event.description}
          </Text>
        )}
        <Text style={[styles.notifStatus, { color: colors.textMuted }]}>
          {event.notification_id
            ? `🔔 Recordatorio programado${recurrenceText}`
            : 'Sin recordatorio (hora pasada o sin permiso)'}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(event.id)}
      >
        <Text style={[styles.deleteText, { color: colors.dangerText }]}>
          Eliminar
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  timeBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 12,
  },
  timeText: {
    color: '#1D4ED8',
    fontWeight: '700',
    fontSize: 13,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  description: {
    fontSize: 14,
    color: '#4B5563',
    marginTop: 4,
  },
  notifStatus: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 6,
  },
  deleteButton: {
    paddingLeft: 10,
    paddingVertical: 2,
  },
  deleteText: {
    fontSize: 12,
    color: '#DC2626',
    fontWeight: '600',
  },
});

export default EventCard;