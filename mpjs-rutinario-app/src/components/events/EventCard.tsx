import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ImportantEvent } from '../../types/models';

interface EventCardProps {
  event: ImportantEvent;
  onDelete: (id: number) => void;
}

const EventCard = ({ event, onDelete }: EventCardProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.timeBadge}>
        <Text style={styles.timeText}>{event.time}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{event.title}</Text>
        {event.description.length > 0 && (
          <Text style={styles.description}>{event.description}</Text>
        )}
        <Text style={styles.notifStatus}>
          {event.notification_id
            ? '🔔 Recordatorio programado'
            : 'Sin recordatorio (hora pasada o sin permiso)'}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(event.id)}
      >
        <Text style={styles.deleteText}>Eliminar</Text>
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