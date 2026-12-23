import { useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { ScrollView, StyleSheet } from 'react-native';
import HabitForm from '../../components/habits/HabitForm';
import { useTheme } from '../../context/ThemeContext';
import { createHabit } from '../../database/service/habits.service';
import { Priority } from '../../types/models';

const NewHabitScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();
  const { colors } = useTheme();

  const handleCreate = async (
    name: string,
    description: string,
    priority: Priority
  ) => {
    await createHabit(db, name, description, priority);
    router.back();
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <HabitForm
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