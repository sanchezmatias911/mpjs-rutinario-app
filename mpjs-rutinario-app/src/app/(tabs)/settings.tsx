import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import {
    Alert,
    Keyboard,
    ScrollView,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import {
    getUserProfile,
    saveUserProfile,
} from '../../database/service/user.service';
import { commonStyles } from '../../styles/common.styles';
import { settingsStyles } from '../../styles/screens/settings.styles';

const SettingsScreen = () => {
  const db = useSQLiteContext();
  const { isDark, colors, toggleTheme } = useTheme();

  const [name, setName] = useState('');
  const [newPhrase, setNewPhrase] = useState('');
  const [phrases, setPhrases] = useState<string[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const loadProfile = useCallback(async () => {
    const profile = await getUserProfile(db);
    if (profile) {
      setName(profile.name);
      const splitPhrases = profile.bio
        .split(/\r?\n+/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0);
      setPhrases(splitPhrases);
    }
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      loadProfile();
    }, [loadProfile])
  );

  const handleAddOrUpdatePhrase = () => {
    const clean = newPhrase.trim();
    if (!clean) return;

    if (editingIndex !== null) {
      setPhrases((prev) =>
        prev.map((item, i) => (i === editingIndex ? clean : item))
      );
      setEditingIndex(null);
    } else {
      setPhrases((prev) => [...prev, clean]);
    }

    setNewPhrase('');
    Keyboard.dismiss();
  };

  const handleStartEdit = (index: number) => {
    setEditingIndex(index);
    setNewPhrase(phrases[index]);
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setNewPhrase('');
    Keyboard.dismiss();
  };

  const handleRemovePhrase = (index: number) => {
    setPhrases((prev) => prev.filter((_, i) => i !== index));
    if (editingIndex === index) {
      setEditingIndex(null);
      setNewPhrase('');
    } else if (editingIndex !== null && index < editingIndex) {
      setEditingIndex(editingIndex - 1);
    }
  };

  const handleSaveProfile = async () => {
    Keyboard.dismiss();
    try {
      setIsSaving(true);
      const pending = newPhrase.trim();
      let finalPhrases = phrases;

      if (pending) {
        finalPhrases =
          editingIndex !== null
            ? phrases.map((item, i) => (i === editingIndex ? pending : item))
            : [...phrases, pending];
      }

      const bioToSave = finalPhrases.join('\n');

      await saveUserProfile(db, name, bioToSave);
      setPhrases(finalPhrases);
      setNewPhrase('');
      setEditingIndex(null);
      Alert.alert('Guardado', 'Tu perfil se actualizó correctamente.');
    } catch (err) {
      Alert.alert(
        'Error',
        err instanceof Error ? err.message : 'No se pudo guardar el perfil.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ScrollView
      style={[
        commonStyles.scrollContainer,
        { backgroundColor: colors.background },
      ]}
      contentContainerStyle={commonStyles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <View
        style={[
          commonStyles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Text style={[commonStyles.sectionLabel, { color: colors.textMuted }]}>
          CONFIGURAR PERFIL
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
            onChangeText={setNewPhrase}
            placeholder={
              editingIndex !== null
                ? 'Edita la frase...'
                : 'Escribe una frase...'
            }
            placeholderTextColor={colors.textMuted}
            onSubmitEditing={handleAddOrUpdatePhrase}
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
            onPress={handleAddOrUpdatePhrase}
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
            onPress={handleCancelEdit}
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
                    style={[
                      settingsStyles.phraseText,
                      { color: colors.text },
                    ]}
                    numberOfLines={2}
                  >
                    • {phrase}
                  </Text>
                  <View style={settingsStyles.phraseActions}>
                    <TouchableOpacity
                      style={settingsStyles.actionButton}
                      onPress={() => handleStartEdit(index)}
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
                      onPress={() => handleRemovePhrase(index)}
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

      <View
        style={[
          commonStyles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Text style={[commonStyles.sectionLabel, { color: colors.textMuted }]}>
          APARIENCIA
        </Text>
        <View style={settingsStyles.themeRow}>
          <Text style={[settingsStyles.themeLabel, { color: colors.text }]}>
            Modo oscuro
          </Text>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: '#D1D5DB', true: colors.primary }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default SettingsScreen;