import { useState } from 'react';
import {
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { EventRecurrence } from '../../types/models';

interface EventFormModalProps {
  visible: boolean;
  date: string;
  onClose: () => void;
  onSubmit: (
    title: string,
    description: string,
    time: string,
    recurrence: EventRecurrence
  ) => Promise<void>;
}

const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

const RECURRENCE_OPTIONS: { value: EventRecurrence; label: string }[] = [
  { value: 'none', label: 'Una vez' },
  { value: 'daily', label: 'Diaria' },
  { value: 'weekly', label: 'Semanal' },
];

const EventFormModal = ({
  visible,
  date,
  onClose,
  onSubmit,
}: EventFormModalProps) => {
  const { colors } = useTheme();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [time, setTime] = useState('09:00');
  const [recurrence, setRecurrence] = useState<EventRecurrence>('none');
  const [error, setError] = useState<string | null>(null);

  const resetAndClose = () => {
    setTitle('');
    setDescription('');
    setTime('09:00');
    setRecurrence('none');
    setError(null);
    onClose();
  };

  const handleSave = async () => {
    const cleanTime = time.trim();
    if (!TIME_REGEX.test(cleanTime)) {
      setError('Ingresa una hora válida en formato HH:MM (ej. 09:30 o 18:00).');
      return;
    }

    try {
      setError(null);
      await onSubmit(title, description, cleanTime, recurrence);
      resetAndClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo guardar el evento.'
      );
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={[styles.container, { backgroundColor: colors.card }]}>
          <Text style={[styles.heading, { color: colors.text }]}>
            Nuevo evento ({date})
          </Text>

          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Título *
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
            placeholder="Ej. Turno médico"
            placeholderTextColor={colors.textMuted}
            value={title}
            onChangeText={setTitle}
          />

          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Hora (HH:MM) *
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
            placeholder="09:00"
            placeholderTextColor={colors.textMuted}
            value={time}
            onChangeText={setTime}
            keyboardType="numbers-and-punctuation"
            maxLength={5}
          />

          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Repetir
          </Text>
          <View style={styles.recurrenceRow}>
            {RECURRENCE_OPTIONS.map((option) => {
              const isSelected = recurrence === option.value;
              return (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.recurrenceButton,
                    {
                      backgroundColor: isSelected
                        ? colors.primary
                        : colors.cardMuted,
                      borderColor: isSelected ? colors.primary : colors.border,
                    },
                  ]}
                  onPress={() => setRecurrence(option.value)}
                >
                  <Text
                    style={[
                      styles.recurrenceText,
                      {
                        color: isSelected
                          ? colors.primaryText
                          : colors.textSecondary,
                      },
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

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
            placeholder="Detalles o recordatorio adicional..."
            placeholderTextColor={colors.textMuted}
            value={description}
            onChangeText={setDescription}
            multiline
          />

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
    fontSize: 19,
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
  recurrenceRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  recurrenceButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  recurrenceText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  errorText: {
    color: '#DC2626',
    fontSize: 13,
    marginTop: 8,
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
    fontWeight: '700',
  },
});

export default EventFormModal;