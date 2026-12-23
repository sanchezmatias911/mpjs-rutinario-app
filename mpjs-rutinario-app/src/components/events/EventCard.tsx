import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { eventCardStyles } from '../../styles/components/EventCard.styles';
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
        eventCardStyles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View
        style={[
          eventCardStyles.timeBadge,
          { backgroundColor: isDark ? '#1E3A8A' : '#EFF6FF' },
        ]}
      >
        <Text
          style={[
            eventCardStyles.timeText,
            { color: isDark ? '#BFDBFE' : '#1D4ED8' },
          ]}
        >
          {event.time}
        </Text>
      </View>

      <View style={eventCardStyles.content}>
        <Text style={[eventCardStyles.title, { color: colors.text }]}>
          {event.title}
        </Text>
        {event.description.length > 0 && (
          <Text
            style={[
              eventCardStyles.description,
              { color: colors.textSecondary },
            ]}
          >
            {event.description}
          </Text>
        )}
        <Text
          style={[eventCardStyles.notifStatus, { color: colors.textMuted }]}
        >
          {event.notification_id
            ? `🔔 Recordatorio programado${recurrenceText}`
            : 'Sin recordatorio (hora pasada o sin permiso)'}
        </Text>
      </View>

      <TouchableOpacity
        style={eventCardStyles.deleteButton}
        onPress={() => onDelete(event.id)}
      >
        <Text
          style={[eventCardStyles.deleteText, { color: colors.dangerText }]}
        >
          Eliminar
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default EventCard;