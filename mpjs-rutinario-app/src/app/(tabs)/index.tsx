import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';
import GoalsSection from '../../components/user/GoalsSection';
import ProfileCard from '../../components/user/ProfileCard';
import TodaySummaryCard from '../../components/user/TodaySummaryCard';
import { useTheme } from '../../context/ThemeContext';
import {
  createGoal,
  listGoals,
  removeGoal,
  updateGoal,
} from '../../database/service/goals.service';
import { getTodayTasksSummary } from '../../database/service/task.sevice';
import { getUserProfile } from '../../database/service/user.service';
import { commonStyles } from '../../styles/common.styles';
import { GoalWithProgress } from '../../types/models';
import { getTodayISO } from '../../utils/date';

const UserScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();
  const { colors } = useTheme();
  const todayISO = getTodayISO();

  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [summary, setSummary] = useState({ total: 0, done: 0, pending: 0 });
  const [goals, setGoals] = useState<GoalWithProgress[]>([]);

  const loadData = useCallback(async () => {
    const [profile, todaySummary, allGoals] = await Promise.all([
      getUserProfile(db),
      getTodayTasksSummary(db),
      listGoals(db),
    ]);

    if (profile) {
      setName(profile.name);
      setBio(profile.bio);
    }
    setSummary(todaySummary);
    setGoals(allGoals);
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const handleCreateGoal = async (title: string, description: string) => {
    await createGoal(db, title, description);
    await loadData();
  };

  const handleUpdateGoal = async (
    id: number,
    title: string,
    description: string
  ) => {
    await updateGoal(db, id, title, description);
    await loadData();
  };

  const handleDeleteGoal = async (id: number) => {
    await removeGoal(db, id);
    await loadData();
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
      <ProfileCard name={name} bio={bio} />

      <TodaySummaryCard
        todayISO={todayISO}
        summary={summary}
        onGoToToday={() => router.push(`/day/${todayISO}`)}
      />

      <GoalsSection
        goals={goals}
        onCreateGoal={handleCreateGoal}
        onUpdateGoal={handleUpdateGoal}
        onDeleteGoal={handleDeleteGoal}
      />
    </ScrollView>
  );
};

export default UserScreen;