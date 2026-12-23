import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { getTodayTasksSummary } from '../../database/service/task.sevice';
import {
  getUserProfile,
  saveUserProfile,
} from '../../database/service/user.service';
import { formatReadableDate, getTodayISO } from '../../utils/date';

const UserScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();
  const todayISO = getTodayISO();

  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [isEditing, setIsEditing] = useState(false);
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

  const handleSaveProfile = async () => {
    try {
      await saveUserProfile(db, name, bio);
      setIsEditing(false);
      await loadData();
    } catch (err) {
      Alert.alert(
        'Error',
        err instanceof Error ? err.message : 'No se pudo guardar el perfil.'
      );
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.sectionLabel}>PERFIL</Text>

        {isEditing ? (
          <>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Tu nombre"
            />
            <TextInput
              style={[styles.input, styles.textArea]}
              value={bio}
              onChangeText={setBio}
              placeholder="Sobre ti o tus metas..."
              multiline
            />
            <View style={styles.row}>
              <TouchableOpacity
                style={[styles.button, styles.secondaryButton]}
                onPress={() => {
                  setIsEditing(false);
                  loadData();
                }}
              >
                <Text style={styles.secondaryButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.primaryButton]}
                onPress={handleSaveProfile}
              >
                <Text style={styles.primaryButtonText}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            <Text style={styles.name}>{name || 'Tu Nombre'}</Text>
            <Text style={styles.bio}>
              {bio || 'Agrega una breve descripción sobre tus objetivos.'}
            </Text>
            <TouchableOpacity
              style={styles.editLink}
              onPress={() => setIsEditing(true)}
            >
              <Text style={styles.editLinkText}>Editar perfil</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionLabel}>TAREAS DE HOY</Text>
        <Text style={styles.dateText}>{formatReadableDate(todayISO)}</Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{summary.total}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statNumber, { color: '#16A34A' }]}>
              {summary.done}
            </Text>
            <Text style={styles.statLabel}>Hechas</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statNumber, { color: '#D97706' }]}>
              {summary.pending}
            </Text>
            <Text style={styles.statLabel}>Pendientes</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.ctaButton}
          onPress={() => router.push(`/day/${todayISO}`)}
        >
          <Text style={styles.ctaButtonText}>Ir a las tareas de hoy</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  content: { padding: 16 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  name: { fontSize: 22, fontWeight: '700', color: '#111827' },
  bio: { fontSize: 14, color: '#4B5563', marginTop: 6, lineHeight: 20 },
  editLink: { marginTop: 12, alignSelf: 'flex-start' },
  editLinkText: { color: '#2563EB', fontWeight: '600', fontSize: 14 },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 10,
    fontSize: 15,
    marginBottom: 10,
    color: '#111827',
  },
  textArea: { minHeight: 70, textAlignVertical: 'top' },
  row: { flexDirection: 'row', gap: 10 },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryButton: { backgroundColor: '#2563EB' },
  secondaryButton: { backgroundColor: '#F3F4F6' },
  primaryButtonText: { color: '#FFFFFF', fontWeight: '600' },
  secondaryButtonText: { color: '#374151', fontWeight: '600' },
  dateText: {
    fontSize: 15,
    color: '#374151',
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
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    marginHorizontal: 4,
  },
  statNumber: { fontSize: 22, fontWeight: '700', color: '#111827' },
  statLabel: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  ctaButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  ctaButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});

export default UserScreen;