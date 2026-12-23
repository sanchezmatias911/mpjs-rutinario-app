import { useState } from 'react';
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { Habit } from '../../types/models';

interface TaskFormModalProps {
  visible: boolean;
  habits: Habit[];
  onClose: () => void;
  onSubmit: (
    title: string,
    description: string,
    habitId: number | null
  ) => Promise<void>;
}

const TaskFormModal = ({
  visible,
  habits,
  onClose,
  onSubmit,
}: TaskFormModalProps) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedHabitId, setSelectedHabitId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const resetAndClose = () => {
    setTitle('');
    setDescription('');
    setSelectedHabitId(null);
    setError(null);
    onClose();
  };

  const handleSave = async () => {
    try {
      setError(null);
      await onSubmit(title, description, selectedHabitId);
      resetAndClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo guardar la tarea.'
      );
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.heading}>Nueva tarea</Text>

          <Text style={styles.label}>Nombre *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej. Correr 30 minutos"
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Detalles opcionales..."
            value={description}
            onChangeText={setDescription}
            multiline
          />

          <Text style={styles.label}>Vincular a un hábito (opcional)</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.habitsRow}
          >
            <TouchableOpacity
              style={[
                styles.chip,
                selectedHabitId === null && styles.chipSelected,
              ]}
              onPress={() => setSelectedHabitId(null)}
            >
              <Text
                style={[
                  styles.chipText,
                  selectedHabitId === null && styles.chipTextSelected,
                ]}
              >
                Ninguno
              </Text>
            </TouchableOpacity>

            {habits.map((habit) => {
              const isSelected = selectedHabitId === habit.id;
              return (
                <TouchableOpacity
                  key={habit.id}
                  style={[styles.chip, isSelected && styles.chipSelected]}
                  onPress={() => setSelectedHabitId(habit.id)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      isSelected && styles.chipTextSelected,
                    ]}
                  >
                    {habit.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {error && <Text style={styles.errorText}>{error}</Text>}

          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={resetAndClose}
            >
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.saveButton]}
              onPress={handleSave}
            >
              <Text style={styles.saveText}>Guardar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
  },
  textArea: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
  habitsRow: {
    marginTop: 4,
    marginBottom: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    marginRight: 8,
    backgroundColor: '#F9FAFB',
  },
  chipSelected: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  chipText: {
    fontSize: 13,
    color: '#374151',
    fontWeight: '500',
  },
  chipTextSelected: {
    color: '#FFFFFF',
  },
  errorText: {
    color: '#DC2626',
    fontSize: 13,
    marginTop: 6,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#F3F4F6',
  },
  saveButton: {
    backgroundColor: '#2563EB',
  },
  cancelText: {
    color: '#374151',
    fontWeight: '600',
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default TaskFormModal;