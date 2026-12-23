import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import {
    Alert,
    Keyboard,
    ScrollView,
    StyleSheet,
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
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
          CONFIGURAR PERFIL
        </Text>

        <Text style={[styles.label, { color: colors.textSecondary }]}>
          Nombre *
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
          value={name}
          onChangeText={setName}
          placeholder="Tu nombre"
          placeholderTextColor={colors.textMuted}
        />

        <Text style={[styles.label, { color: colors.textSecondary }]}>
          Frases / Objetivos
        </Text>

        <View style={styles.addRow}>
          <TextInput
            style={[
              styles.input,
              styles.addInput,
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
              styles.addButton,
              {
                backgroundColor: colors.primary,
                opacity: newPhrase.trim().length === 0 ? 0.5 : 1,
              },
            ]}
            onPress={handleAddOrUpdatePhrase}
            disabled={newPhrase.trim().length === 0}
          >
            <Text style={[styles.addButtonText, { color: colors.primaryText }]}>
              {editingIndex !== null ? 'Actualizar' : 'Agregar'}
            </Text>
          </TouchableOpacity>
        </View>

        {editingIndex !== null && (
          <TouchableOpacity
            style={styles.cancelEditButton}
            onPress={handleCancelEdit}
          >
            <Text style={[styles.cancelEditText, { color: colors.textMuted }]}>
              Cancelar edición
            </Text>
          </TouchableOpacity>
        )}

        {phrases.length > 0 && (
          <View style={styles.phrasesList}>
            {phrases.map((phrase, index) => {
              const isEditing = editingIndex === index;
              return (
                <View
                  key={`${phrase}-${index}`}
                  style={[
                    styles.phraseItem,
                    {
                      backgroundColor: colors.cardMuted,
                      borderColor: isEditing ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[styles.phraseText, { color: colors.text }]}
                    numberOfLines={2}
                  >
                    • {phrase}
                  </Text>
                  <View style={styles.phraseActions}>
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => handleStartEdit(index)}
                    >
                      <Text
                        style={[styles.editText, { color: colors.primary }]}
                      >
                        Editar
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => handleRemovePhrase(index)}
                    >
                      <Text
                        style={[
                          styles.removeText,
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
            styles.saveButton,
            { backgroundColor: colors.primary, opacity: isSaving ? 0.7 : 1 },
          ]}
          onPress={handleSaveProfile}
          disabled={isSaving}
        >
          <Text style={[styles.saveButtonText, { color: colors.primaryText }]}>
            {isSaving ? 'Guardando...' : 'Guardar perfil'}
          </Text>
        </TouchableOpacity>
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
          APARIENCIA
        </Text>
        <View style={styles.themeRow}>
          <Text style={[styles.themeLabel, { color: colors.text }]}>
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

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16 },
  card: {
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    marginBottom: 12,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  addInput: {
    flex: 1,
    marginBottom: 0,
  },
  addButton: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  cancelEditButton: {
    alignSelf: 'flex-start',
    marginBottom: 10,
    marginTop: -4,
  },
  cancelEditText: {
    fontSize: 13,
    fontWeight: '600',
  },
  phrasesList: {
    gap: 8,
    marginBottom: 16,
  },
  phraseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    gap: 10,
  },
  phraseText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  phraseActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionButton: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  editText: {
    fontSize: 13,
    fontWeight: '600',
  },
  removeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  saveButton: {
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  saveButtonText: {
    fontWeight: '700',
    fontSize: 15,
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  themeLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SettingsScreen;