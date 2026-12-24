import { ReactNode } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';

interface BottomFormModalProps {
  visible: boolean;
  title: string;
  submitLabel?: string;
  error?: string | null;
  onClose: () => void;
  onSubmit: () => void;
  children: ReactNode;
}

const BottomFormModal = ({
  visible,
  title,
  submitLabel = 'Guardar',
  error,
  onClose,
  onSubmit,
  children,
}: BottomFormModalProps) => {
  const { colors } = useTheme();

  const handleClose = () => {
    Keyboard.dismiss();
    onClose();
  };

  const handleSubmit = () => {
    Keyboard.dismiss();
    onSubmit();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={commonStyles.modalOverlay}>
          <View
            style={[
              commonStyles.modalContainer,
              { backgroundColor: colors.card, maxHeight: '88%' },
            ]}
          >
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 12 }}
            >
              <Text style={[commonStyles.modalTitle, { color: colors.text }]}>
                {title}
              </Text>

              {children}

              {error && (
                <Text
                  style={[commonStyles.errorText, { color: colors.dangerText }]}
                >
                  {error}
                </Text>
              )}

              <View style={commonStyles.formActions}>
                <TouchableOpacity
                  style={[
                    commonStyles.formButton,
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
                    commonStyles.formButton,
                    { backgroundColor: colors.primary },
                  ]}
                  onPress={handleSubmit}
                >
                  <Text
                    style={{ color: colors.primaryText, fontWeight: '700' }}
                  >
                    {submitLabel}
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default BottomFormModal;