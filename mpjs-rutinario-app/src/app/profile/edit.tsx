import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import PhrasesEditor from '../../../src/components/profile/PhrasesEditor';
import { useTheme } from '../../context/ThemeContext';
import { useProfileEditor } from '../../hooks/useProfileEditor';
import { commonStyles } from '../../styles/common.styles';
import { settingsStyles } from '../../styles/screens/settings.styles';

const EditProfileScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();

  const {
    name,
    setName,
    newPhrase,
    setNewPhrase,
    phrases,
    editingIndex,
    isSaving,
    loadProfile,
    handleAddOrUpdatePhrase,
    handleStartEdit,
    handleCancelEdit,
    handleRemovePhrase,
    handleSaveProfile,
  } = useProfileEditor(() => router.back());

  useFocusEffect(
    useCallback(() => {
      loadProfile();
    }, [loadProfile])
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 20}
    >
      <ScrollView
        style={commonStyles.scrollContainer}
        contentContainerStyle={[
          commonStyles.scrollContent,
          { paddingBottom: 48 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            commonStyles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={[commonStyles.sectionLabel, { color: colors.textMuted }]}>
            DATOS DEL PERFIL
          </Text>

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
            value={name}
            onChangeText={setName}
            placeholder="Tu nombre"
            placeholderTextColor={colors.textMuted}
          />

          <PhrasesEditor
            phrases={phrases}
            newPhrase={newPhrase}
            editingIndex={editingIndex}
            onChangeNewPhrase={setNewPhrase}
            onSubmitPhrase={handleAddOrUpdatePhrase}
            onStartEdit={handleStartEdit}
            onCancelEdit={handleCancelEdit}
            onRemovePhrase={handleRemovePhrase}
          />

          <TouchableOpacity
            style={[
              settingsStyles.saveButton,
              { backgroundColor: colors.primary, opacity: isSaving ? 0.7 : 1 },
            ]}
            onPress={handleSaveProfile}
            disabled={isSaving}
          >
            <Text
              style={[
                settingsStyles.saveButtonText,
                { color: colors.primaryText },
              ]}
            >
              {isSaving ? 'Guardando...' : 'Guardar perfil'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default EditProfileScreen;