import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';
import HabitForm from '../../components/habits/HabitForm';
import { useTheme } from '../../context/ThemeContext';
import { listGoals } from '../../database/service/goals.service';
import { createHabit } from '../../database/service/habits.service';
import { commonStyles } from '../../styles/common.styles';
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
      style={[
        commonStyles.scrollContainer,
        { backgroundColor: colors.background },
      ]}
      contentContainerStyle={commonStyles.scrollContent}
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

export default NewHabitScreen;