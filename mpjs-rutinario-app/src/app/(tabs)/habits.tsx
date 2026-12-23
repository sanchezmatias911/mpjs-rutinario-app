import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { FlatList, View } from 'react-native';
import EmptyState from '../../components/common/EmptyState';
import FloatingActionButton from '../../components/common/FloatingActionButton';
import HabitCard from '../../components/habits/HabitCard';
import { useTheme } from '../../context/ThemeContext';
import { listHabitsWithStats } from '../../database/service/habits.service';
import { commonStyles } from '../../styles/common.styles';
import { HabitWithStats } from '../../types/models';

const HabitsScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();
  const { colors } = useTheme();
  const [habits, setHabits] = useState<HabitWithStats[]>([]);

  const loadHabits = useCallback(async () => {
    const data = await listHabitsWithStats(db);
    setHabits(data);
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      loadHabits();
    }, [loadHabits])
  );

  return (
    <View
      style={[
        commonStyles.screenContainer,
        { backgroundColor: colors.background },
      ]}
    >
      <FlatList
        data={habits}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={commonStyles.listContent}
        renderItem={({ item }) => (
          <HabitCard
            habit={item}
            onPress={(id) => router.push(`/habit/${id}`)}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            title="Todavía no tienes hábitos"
            subtitle="Crea tu primer hábito para vincularlo a tus tareas diarias y medir tu constancia."
          />
        }
      />

      <FloatingActionButton
        label="+ Nuevo hábito"
        onPress={() => router.push('/habit/new')}
      />
    </View>
  );
};

export default HabitsScreen;