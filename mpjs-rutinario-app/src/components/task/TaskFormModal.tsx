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
import { useTheme } from '../../context/ThemeContext';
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
  const { colors } = useTheme();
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
        <View style={[styles.container, { backgroundColor: colors.card }]}>
          <Text style={[styles.heading, { color: colors.text }]}>
            Nueva tarea
          </Text>

          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Nombre *
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.inputBg,
                borderColor: colors.border,
                color: colors.text,
              },
            ]}
            placeholder="Ej. Correr 30 minutos"
            placeholderTextColor={colors.textMuted}
            value={title}
            onChangeText={setTitle}
          />

          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Descripción
          </Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              {
                backgroundColor: colors.inputBg,
                borderColor: colors.border,
                color: colors.text,
              },
            ]}
            placeholder="Detalles opcionales..."
            placeholderTextColor={colors.textMuted}
            value={description}
            onChangeText={setDescription}
            multiline
          />

          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Vincular a un hábito (opcional)
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            style={styles.habitsRow}
          >
            <TouchableOpacity
              style={[
                styles.chip,
                {
                  backgroundColor:
                    selectedHabitId === null
                      ? colors.primary
                      : colors.cardMuted,
                  borderColor:
                    selectedHabitId === null ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setSelectedHabitId(null)}
            >
              <Text
                style={[
                  styles.chipText,
                  {
                    color:
                      selectedHabitId === null
                        ? colors.primaryText
                        : colors.textSecondary,
                  },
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
                  style={[
                    styles.chip,
                    {
                      backgroundColor: isSelected
                        ? colors.primary
                        : colors.cardMuted,
                      borderColor: isSelected ? colors.primary : colors.border,
                    },
                  ]}
                  onPress={() => setSelectedHabitId(habit.id)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      {
                        color: isSelected
                          ? colors.primaryText
                          : colors.textSecondary,
                      },
                    ]}
                  >
                    {habit.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {error && (
            <Text style={[styles.errorText, { color: colors.dangerText }]}>
              {error}
            </Text>
          )}

          <View style={styles.actions}>
            <TouchableOpacity
              style={[
                styles.button,
                styles.cancelButton,
                { backgroundColor: colors.cardMuted },
              ]}
              onPress={resetAndClose}
            >
              <Text
                style={[styles.cancelText, { color: colors.textSecondary }]}
              >
                Cancelar
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.button,
                styles.saveButton,
                { backgroundColor: colors.primary },
              ]}
              onPress={handleSave}
            >
              <Text style={[styles.saveText, { color: colors.primaryText }]}>
                Guardar
              </Text>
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
  chipText: {
    fontSize: 13,
    color: '#374151',
    fontWeight: '500',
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