import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import HabitCard from '../../components/habits/HabitCard';
import { useTheme } from '../../context/ThemeContext';
import { listHabitsWithStats } from '../../database/service/habits.service';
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
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={habits}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <HabitCard
            habit={item}
            onPress={(id) => router.push(`/habit/${id}`)}
          />
        )}
        ListEmptyComponent={
          <View
            style={[
              styles.emptyBox,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              Todavía no tienes hábitos
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textMuted }]}>
              Crea tu primer hábito para vincularlo a tus tareas diarias y medir
              tu constancia.
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => router.push('/habit/new')}
      >
        <Text style={[styles.fabText, { color: colors.primaryText }]}>
          + Nuevo hábito
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', padding: 16 },
  listContent: { paddingBottom: 90 },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginTop: 12,
  },
  emptyTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
  emptySubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    backgroundColor: '#2563EB',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 28,
    elevation: 4,
  },
  fabText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});

export default HabitsScreen;