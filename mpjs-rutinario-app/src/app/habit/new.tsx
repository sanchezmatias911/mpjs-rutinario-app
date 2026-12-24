import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';
import HabitForm from '../../components/habits/HabitForm';
import { useServices } from '../../context/ServicesContext';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { Goal, Priority } from '../../types/models';

const NewHabitScreen = () => {
  const { habits: habitService, goals: goalService } = useServices();
  const router = useRouter();
  const { colors } = useTheme();
  const [goals, setGoals] = useState<Goal[]>([]);

  const loadGoals = useCallback(async () => {
    const allGoals = await goalService.listGoals();
    setGoals(allGoals);
  }, [goalService]);

  useFocusEffect(
    useCallback(() => {
      loadGoals();
    }, [loadGoals])
  );

  const handleCreate = async (
    name: string,
    description: string,
    priority: Priority,
    goalIds: number[]
  ) => {
    await habitService.createHabit(name, description, priority, goalIds);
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