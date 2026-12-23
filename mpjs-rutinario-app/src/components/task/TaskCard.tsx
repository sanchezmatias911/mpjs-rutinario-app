import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Task } from '../../types/models';

interface TaskCardProps {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (id: number) => void;
}

const TaskCard = ({ task, onToggle, onDelete }: TaskCardProps) => {
  const isDone = task.is_done === 1;

  return (
    <View style={[styles.card, isDone && styles.cardDone]}>
      <TouchableOpacity
        style={[styles.checkbox, isDone && styles.checkboxDone]}
        onPress={() => onToggle(task)}
        accessibilityLabel={isDone ? 'Marcar como pendiente' : 'Marcar como hecha'}
      >
        {isDone && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={[styles.title, isDone && styles.textDone]}>
          {task.title}
        </Text>

        {task.description.length > 0 && (
          <Text style={[styles.description, isDone && styles.textDone]}>
            {task.description}
          </Text>
        )}

        {task.habit_name && (
          <View style={styles.habitBadge}>
            <Text style={styles.habitBadgeText}>Hábito: {task.habit_name}</Text>
          </View>
        )}
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(task.id)}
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
  cardDone: {
    backgroundColor: '#F9FAFB',
    borderColor: '#D1D5DB',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  checkboxDone: {
    backgroundColor: '#16A34A',
    borderColor: '#16A34A',
  },
  checkmark: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  description: {
    fontSize: 14,
    color: '#4B5563',
    marginTop: 4,
  },
  textDone: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },
  habitBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginTop: 8,
  },
  habitBadgeText: {
    fontSize: 12,
    color: '#1D4ED8',
    fontWeight: '500',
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

export default TaskCard;