import { useEffect, useState } from 'react';
import {
    Keyboard,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { GoalWithProgress } from '../../types/models';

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
    Keyboard.dismiss();
    setError(null);
    onClose();
  };

  const handleSave = async () => {
    Keyboard.dismiss();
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
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View
          style={[styles.modalContainer, { backgroundColor: colors.card }]}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              {isEditing ? 'Editar objetivo' : 'Nuevo objetivo'}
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
              placeholder="Ej. Mejorar mi condición física"
              placeholderTextColor={colors.textMuted}
              value={title}
              onChangeText={setTitle}
            />

            <Text style={[styles.label, { color: colors.textSecondary }]}>
              Descripción (opcional)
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
              placeholder="¿Qué quieres lograr?"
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

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[
                  styles.modalButton,
                  { backgroundColor: colors.cardMuted },
                ]}
                onPress={handleClose}
              >
                <Text
                  style={{ color: colors.textSecondary, fontWeight: '600' }}
                >
                  Cancelar
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.modalButton,
                  { backgroundColor: colors.primary },
                ]}
                onPress={handleSave}
              >
                <Text style={{ color: colors.primaryText, fontWeight: '700' }}>
                  {isEditing ? 'Guardar cambios' : 'Guardar'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 6, marginTop: 6 },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 8,
  },
  textArea: { minHeight: 72, textAlignVertical: 'top' },
  errorText: { fontSize: 13, marginTop: 4 },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 16 },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
});

export default GoalFormModal;