import { useEffect, useState } from 'react';
import { Text, TextInput } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { GoalWithProgress } from '../../types/models';
import BottomFormModal from '../common/BottomFormModal';

interface GoalFormModalProps {
  visible: boolean;
  editingGoal: GoalWithProgress | null;
  onClose: () => void;
  onSave: (title: string, description: string) => Promise<void>;
}

const GoalFormModal = ({
  visible,
  editingGoal,
  onClose,
  onSave,
}: GoalFormModalProps) => {
  const { colors } = useTheme();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (visible) {
      setTitle(editingGoal ? editingGoal.title : '');
      setDescription(editingGoal ? editingGoal.description || '' : '');
      setError(null);
    }
  }, [visible, editingGoal]);

  const handleClose = () => {
    setError(null);
    onClose();
  };

  const handleSave = async () => {
    try {
      setError(null);
      await onSave(title, description);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo guardar el objetivo.'
      );
    }
  };

  const isEditing = editingGoal !== null;

  return (
    <BottomFormModal
      visible={visible}
      title={isEditing ? 'Editar objetivo' : 'Nuevo objetivo'}
      submitLabel={isEditing ? 'Guardar cambios' : 'Guardar'}
      error={error}
      onClose={handleClose}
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
        placeholder="Ej. Mejorar mi condición física"
        placeholderTextColor={colors.textMuted}
        value={title}
        onChangeText={setTitle}
      />

      <Text style={[commonStyles.label, { color: colors.textSecondary }]}>
        Descripción (opcional)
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
        placeholder="¿Qué quieres lograr?"
        placeholderTextColor={colors.textMuted}
        value={description}
        onChangeText={setDescription}
        multiline
      />
    </BottomFormModal>
  );
};

export default GoalFormModal;