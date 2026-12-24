import { useCallback, useState } from 'react';
import { Alert, Keyboard } from 'react-native';
import { useServices } from '../context/ServicesContext';

export const useProfileEditor = (onSaved?: () => void) => {
  const { user: userService } = useServices();

  const [name, setName] = useState('');
  const [newPhrase, setNewPhrase] = useState('');
  const [phrases, setPhrases] = useState<string[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const loadProfile = useCallback(async () => {
    const profile = await userService.getUserProfile();
    if (profile) {
      setName(profile.name);
      const splitPhrases = profile.bio
        .split(/\r?\n+/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0);
      setPhrases(splitPhrases);
    }
  }, [userService]);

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

      await userService.saveUserProfile(name, bioToSave);
      setPhrases(finalPhrases);
      setNewPhrase('');
      setEditingIndex(null);
      Alert.alert('Guardado', 'Tu perfil se actualizó correctamente.', [
        { text: 'OK', onPress: onSaved },
      ]);
    } catch (err) {
      Alert.alert(
        'Error',
        err instanceof Error ? err.message : 'No se pudo guardar el perfil.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  return {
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
  };
};