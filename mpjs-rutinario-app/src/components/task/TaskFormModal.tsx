import { useEffect, useState } from 'react';
import { Text, TextInput } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { Habit, Task } from '../../types/models';
import BottomFormModal from '../common/BottomFormModal';
import MultiChipSelector from '../common/MultiChipSelector';

interface TaskFormModalProps {
  visible: boolean;
  habits: Habit[];
  editingTask?: Task | null;
  onClose: () => void;
  onSubmit: (
    title: string,
    description: string,
    habitIds: number[]
  ) => Promise<void>;
}

const TaskFormModal = ({
  visible,
  habits,
  editingTask = null,
  onClose,
  onSubmit,
}: TaskFormModalProps) => {
  const { colors } = useTheme();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedHabitIds, setSelectedHabitIds] = useState<number[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (visible) {
      setTitle(editingTask ? editingTask.title : '');
      setDescription(editingTask ? editingTask.description || '' : '');
      setSelectedHabitIds(editingTask?.habit_ids ?? []);
      setError(null);
    }
  }, [visible, editingTask]);

  const handleToggleHabit = (habitId: number) => {
    setSelectedHabitIds((prev) =>
      prev.includes(habitId)
        ? prev.filter((id) => id !== habitId)
        : [...prev, habitId]
    );
  };

  const resetAndClose = () => {
    setError(null);
    onClose();
  };

  const handleSave = async () => {
    try {
      setError(null);
      await onSubmit(title, description, selectedHabitIds);
      resetAndClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo guardar la tarea.'
      );
    }
  };

  const isEditing = editingTask !== null;

  return (
    <BottomFormModal
      visible={visible}
      title={isEditing ? 'Editar tarea' : 'Nueva tarea'}
      submitLabel={isEditing ? 'Guardar cambios' : 'Guardar'}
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

      {habits.length > 0 && (
        <>
          <Text style={[commonStyles.label, { color: colors.textSecondary }]}>
            Vincular a hábitos (opcional)
          </Text>
          <MultiChipSelector
            items={habits.map((h) => ({ id: h.id, label: h.name }))}
            selectedIds={selectedHabitIds}
            onToggle={handleToggleHabit}
          />
        </>
      )}
    </BottomFormModal>
  );
};

export default TaskFormModal;