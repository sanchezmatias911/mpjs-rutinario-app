import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { settingsStyles } from '../../styles/screens/settings.styles';

interface PhrasesEditorProps {
  phrases: string[];
  newPhrase: string;
  editingIndex: number | null;
  onChangeNewPhrase: (text: string) => void;
  onSubmitPhrase: () => void;
  onStartEdit: (index: number) => void;
  onCancelEdit: () => void;
  onRemovePhrase: (index: number) => void;
}

const PhrasesEditor = ({
  phrases,
  newPhrase,
  editingIndex,
  onChangeNewPhrase,
  onSubmitPhrase,
  onStartEdit,
  onCancelEdit,
  onRemovePhrase,
}: PhrasesEditorProps) => {
  const { colors } = useTheme();

  return (
    <View>
      <Text style={[commonStyles.label, { color: colors.textSecondary }]}>
        Frases / Objetivos
      </Text>

      <View style={settingsStyles.addRow}>
        <TextInput
          style={[
            commonStyles.input,
            settingsStyles.addInput,
            {
              backgroundColor: colors.inputBg,
              borderColor:
                editingIndex !== null ? colors.primary : colors.border,
              color: colors.text,
            },
          ]}
          value={newPhrase}
          onChangeText={onChangeNewPhrase}
          placeholder={
            editingIndex !== null ? 'Edita la frase...' : 'Escribe una frase...'
          }
          placeholderTextColor={colors.textMuted}
          onSubmitEditing={onSubmitPhrase}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={[
            settingsStyles.addButton,
            {
              backgroundColor: colors.primary,
              opacity: newPhrase.trim().length === 0 ? 0.5 : 1,
            },
          ]}
          onPress={onSubmitPhrase}
          disabled={newPhrase.trim().length === 0}
        >
          <Text
            style={[
              settingsStyles.addButtonText,
              { color: colors.primaryText },
            ]}
          >
            {editingIndex !== null ? 'Actualizar' : 'Agregar'}
          </Text>
        </TouchableOpacity>
      </View>

      {editingIndex !== null && (
        <TouchableOpacity
          style={settingsStyles.cancelEditButton}
          onPress={onCancelEdit}
        >
          <Text
            style={[
              settingsStyles.cancelEditText,
              { color: colors.textMuted },
            ]}
          >
            Cancelar edición
          </Text>
        </TouchableOpacity>
      )}

      {phrases.length > 0 && (
        <View style={settingsStyles.phrasesList}>
          {phrases.map((phrase, index) => {
            const isEditing = editingIndex === index;
            return (
              <View
                key={`${phrase}-${index}`}
                style={[
                  settingsStyles.phraseItem,
                  {
                    backgroundColor: colors.cardMuted,
                    borderColor: isEditing ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[settingsStyles.phraseText, { color: colors.text }]}
                  numberOfLines={2}
                >
                  • {phrase}
                </Text>
                <View style={settingsStyles.phraseActions}>
                  <TouchableOpacity
                    style={settingsStyles.actionButton}
                    onPress={() => onStartEdit(index)}
                  >
                    <Text
                      style={[
                        settingsStyles.editText,
                        { color: colors.primary },
                      ]}
                    >
                      Editar
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={settingsStyles.actionButton}
                    onPress={() => onRemovePhrase(index)}
                  >
                    <Text
                      style={[
                        settingsStyles.removeText,
                        { color: colors.dangerText },
                      ]}
                    >
                      Quitar
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
};

export default PhrasesEditor;