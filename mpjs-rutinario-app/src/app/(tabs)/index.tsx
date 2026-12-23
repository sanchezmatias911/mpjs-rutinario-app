import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { getTodayTasksSummary } from '../../database/service/task.sevice';
import { getUserProfile } from '../../database/service/user.service';
import { formatReadableDate, getTodayISO } from '../../utils/date';

const UserScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();
  const { colors } = useTheme();
  const todayISO = getTodayISO();

  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [summary, setSummary] = useState({ total: 0, done: 0, pending: 0 });

  const loadData = useCallback(async () => {
    const [profile, todaySummary] = await Promise.all([
      getUserProfile(db),
      getTodayTasksSummary(db),
    ]);

    if (profile) {
      setName(profile.name);
      setBio(profile.bio);
    }
    setSummary(todaySummary);
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
          PERFIL
        </Text>
        <Text style={[styles.name, { color: colors.text }]}>
          {name || 'Tu Nombre'}
        </Text>
        <Text style={[styles.bio, { color: colors.textSecondary }]}>
          {bio || 'Configura tu descripción desde la pestaña de Ajustes.'}
        </Text>
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
          TAREAS DE HOY
        </Text>
        <Text style={[styles.dateText, { color: colors.textSecondary }]}>
          {formatReadableDate(todayISO)}
        </Text>

        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: colors.cardMuted }]}>
            <Text style={[styles.statNumber, { color: colors.text }]}>
              {summary.total}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>
              Total
            </Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: colors.cardMuted }]}>
            <Text style={[styles.statNumber, { color: '#16A34A' }]}>
              {summary.done}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>
              Hechas
            </Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: colors.cardMuted }]}>
            <Text style={[styles.statNumber, { color: '#D97706' }]}>
              {summary.pending}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>
              Pendientes
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.ctaButton, { backgroundColor: colors.primary }]}
          onPress={() => router.push(`/day/${todayISO}`)}
        >
          <Text style={[styles.ctaButtonText, { color: colors.primaryText }]}>
            Ir a las tareas de hoy
          </Text>
        </TouchableOpacity>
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
    marginBottom: 8,
  },
  name: { fontSize: 22, fontWeight: '700' },
  bio: { fontSize: 14, marginTop: 6, lineHeight: 20 },
  dateText: {
    fontSize: 15,
    textTransform: 'capitalize',
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    marginHorizontal: 4,
  },
  statNumber: { fontSize: 22, fontWeight: '700' },
  statLabel: { fontSize: 12, marginTop: 2 },
  ctaButton: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  ctaButtonText: { fontWeight: '700', fontSize: 15 },
});

export default UserScreen;