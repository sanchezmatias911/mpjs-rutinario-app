import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { eventFormModalStyles } from '../../styles/components/EventFormModal.styles';
import { EventRecurrence } from '../../types/models';
import BottomFormModal from '../common/BottomFormModal';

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
    <BottomFormModal
      visible={visible}
      title={`Nuevo evento (${date})`}
      error={error}
      onClose={resetAndClose}
      onSubmit={handleSave}
    >
      <Text style={[commonStyles.label, { color: colors.textSecondary }]}>
        Título *
      </Text>
      <TextInput
        style={[
          commonStyles.input,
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

      <Text style={[commonStyles.label, { color: colors.textSecondary }]}>
        Hora (HH:MM) *
      </Text>
      <TextInput
        style={[
          commonStyles.input,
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

      <Text style={[commonStyles.label, { color: colors.textSecondary }]}>
        Repetir
      </Text>
      <View style={eventFormModalStyles.recurrenceRow}>
        {RECURRENCE_OPTIONS.map((option) => {
          const isSelected = recurrence === option.value;
          return (
            <TouchableOpacity
              key={option.value}
              style={[
                eventFormModalStyles.recurrenceButton,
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
                  eventFormModalStyles.recurrenceText,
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

      <Text style={[commonStyles.label, { color: colors.textSecondary }]}>
        Descripción
      </Text>
      <TextInput
        style={[
          commonStyles.input,
          commonStyles.textArea,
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
    </BottomFormModal>
  );
};

export default EventFormModal;