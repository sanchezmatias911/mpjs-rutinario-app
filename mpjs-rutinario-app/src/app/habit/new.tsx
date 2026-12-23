import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import HabitForm from '../../components/habits/HabitForm';
import { useTheme } from '../../context/ThemeContext';
import { listGoals } from '../../database/service/goals.service';
import { createHabit } from '../../database/service/habits.service';
import { Goal, Priority } from '../../types/models';

const NewHabitScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();
  const { colors } = useTheme();
  const [goals, setGoals] = useState<Goal[]>([]);

  const loadGoals = useCallback(async () => {
    const allGoals = await listGoals(db);
    setGoals(allGoals);
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      loadGoals();
    }, [loadGoals])
  );

  const handleCreate = async (
    name: string,
    description: string,
    priority: Priority,
    goalId: number | null
  ) => {
    await createHabit(db, name, description, priority, goalId);
    router.back();
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <HabitForm
        goals={goals}
        submitLabel="Crear hábito"
        onSubmit={handleCreate}
        onCancel={() => router.back()}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  content: { padding: 16 },
});

export default NewHabitScreen;