import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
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
        <HabitForm
          goals={goals}
          submitLabel="Crear hábito"
          onSubmit={handleCreate}
          onCancel={() => router.back()}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default NewHabitScreen;