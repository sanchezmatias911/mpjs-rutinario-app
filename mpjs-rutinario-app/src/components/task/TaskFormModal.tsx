import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { taskFormModalStyles } from '../../styles/components/TaskFormModal.styles';
import { Habit } from '../../types/models';
import BottomFormModal from '../common/BottomFormModal';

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
    <BottomFormModal
      visible={visible}
      title="Nueva tarea"
      error={error}
      onClose={resetAndClose}
      onSubmit={handleSave}
    >
      <Text style={[commonStyles.label, { color: colors.textSecondary }]}>
        Nombre *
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
        placeholder="Ej. Correr 30 minutos"
        placeholderTextColor={colors.textMuted}
        value={title}
        onChangeText={setTitle}
      />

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
        placeholder="Detalles opcionales..."
        placeholderTextColor={colors.textMuted}
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={[commonStyles.label, { color: colors.textSecondary }]}>
        Vincular a un hábito (opcional)
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        style={taskFormModalStyles.habitsRow}
      >
        <TouchableOpacity
          style={[
            commonStyles.chip,
            {
              backgroundColor:
                selectedHabitId === null ? colors.primary : colors.cardMuted,
              borderColor:
                selectedHabitId === null ? colors.primary : colors.border,
            },
          ]}
          onPress={() => setSelectedHabitId(null)}
        >
          <Text
            style={[
              commonStyles.chipText,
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
                commonStyles.chip,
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
                  commonStyles.chipText,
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
    </BottomFormModal>
  );
};

export default TaskFormModal;