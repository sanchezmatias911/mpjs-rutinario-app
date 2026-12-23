import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import {
  createGoal,
  listGoals,
  removeGoal,
  updateGoal,
} from '../../database/service/goals.service';
import { getTodayTasksSummary } from '../../database/service/task.sevice';
import { getUserProfile } from '../../database/service/user.service';
import { GoalWithProgress } from '../../types/models';
import { formatReadableDate, getTodayISO } from '../../utils/date';

const UserScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();
  const { colors } = useTheme();
  const todayISO = getTodayISO();

  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [showAllBio, setShowAllBio] = useState(false);
  const [summary, setSummary] = useState({ total: 0, done: 0, pending: 0 });
  const [goals, setGoals] = useState<GoalWithProgress[]>([]);

  // Modal para crear / editar objetivo
  const [goalModalVisible, setGoalModalVisible] = useState(false);
  const [editingGoalId, setEditingGoalId] = useState<number | null>(null);
  const [goalTitle, setGoalTitle] = useState('');
  const [goalDesc, setGoalDesc] = useState('');
  const [goalError, setGoalError] = useState<string | null>(null);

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

  const bioLines = useMemo(
    () =>
      bio
        .split(/\r?\n+/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0),
    [bio]
  );

  const visibleBioLines = showAllBio ? bioLines : bioLines.slice(0, 2);
  const hasMoreBio = bioLines.length > 2;
  const hiddenCount = bioLines.length - 2;

  const openNewGoalModal = () => {
    setEditingGoalId(null);
    setGoalTitle('');
    setGoalDesc('');
    setGoalError(null);
    setGoalModalVisible(true);
  };

  const openEditGoalModal = (goal: GoalWithProgress) => {
    setEditingGoalId(goal.id);
    setGoalTitle(goal.title);
    setGoalDesc(goal.description || '');
    setGoalError(null);
    setGoalModalVisible(true);
  };

  const closeGoalModal = () => {
    setGoalModalVisible(false);
    setEditingGoalId(null);
    setGoalTitle('');
    setGoalDesc('');
    setGoalError(null);
  };

  const handleSaveGoal = async () => {
    try {
      setGoalError(null);
      if (editingGoalId !== null) {
        await updateGoal(db, editingGoalId, goalTitle, goalDesc);
      } else {
        await createGoal(db, goalTitle, goalDesc);
      }
      closeGoalModal();
      await loadData();
    } catch (err) {
      setGoalError(
        err instanceof Error ? err.message : 'No se pudo guardar el objetivo.'
      );
    }
  };

  const handleDeleteGoal = (id: number) => {
    Alert.alert(
      'Eliminar objetivo',
      '¿Seguro que deseas eliminar este objetivo? Tus hábitos no se borrarán.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            await removeGoal(db, id);
            await loadData();
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* SECCIÓN 1: PERFIL / LO QUE PIENSO */}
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

        {bioLines.length > 0 ? (
          <View style={styles.bioList}>
            {visibleBioLines.map((line, index) => (
              <Text
                key={index}
                style={[styles.bio, { color: colors.textSecondary }]}
              >
                • {line}
              </Text>
            ))}

            {hasMoreBio && (
              <TouchableOpacity
                style={styles.toggleBioButton}
                onPress={() => setShowAllBio((prev) => !prev)}
              >
                <Text
                  style={[styles.toggleBioText, { color: colors.primary }]}
                >
                  {showAllBio
                    ? 'Ver menos ▲'
                    : `Ver ${hiddenCount} ${
                        hiddenCount === 1 ? 'frase más' : 'frases más'
                      } ▼`}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <Text style={[styles.bio, { color: colors.textSecondary }]}>
            Configura tu descripción desde la pestaña de Ajustes.
          </Text>
        )}
      </View>

      {/* SECCIÓN 2: TAREAS DE HOY */}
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

      {/* SECCIÓN 3: OBJETIVOS */}
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <View style={styles.goalsHeader}>
          <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
            OBJETIVOS
          </Text>
          <TouchableOpacity onPress={openNewGoalModal}>
            <Text style={[styles.addGoalLink, { color: colors.primary }]}>
              + Nuevo
            </Text>
          </TouchableOpacity>
        </View>

        {goals.length === 0 ? (
          <Text style={[styles.bio, { color: colors.textSecondary }]}>
            Aún no tienes objetivos. Crea uno y vincula tus hábitos para ver tu
            progreso real.
          </Text>
        ) : (
          <View style={styles.goalsList}>
            {goals.map((goal) => {
              const progress =
                goal.total_tasks > 0
                  ? Math.round((goal.completed_tasks / goal.total_tasks) * 100)
                  : 0;
              return (
                <View
                  key={goal.id}
                  style={[
                    styles.goalItem,
                    {
                      backgroundColor: colors.cardMuted,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <View style={styles.goalTopRow}>
                    <Text
                      style={[styles.goalTitle, { color: colors.text }]}
                      numberOfLines={1}
                    >
                      {goal.title}
                    </Text>
                    <View style={styles.goalActions}>
                      <TouchableOpacity onPress={() => openEditGoalModal(goal)}>
                        <Text
                          style={[
                            styles.editGoalText,
                            { color: colors.primary },
                          ]}
                        >
                          Editar
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => handleDeleteGoal(goal.id)}
                      >
                        <Text
                          style={[
                            styles.deleteGoalText,
                            { color: colors.dangerText },
                          ]}
                        >
                          Quitar
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  {!!goal.description && (
                    <Text
                      style={[
                        styles.goalDescription,
                        { color: colors.textSecondary },
                      ]}
                    >
                      {goal.description}
                    </Text>
                  )}

                  <View
                    style={[
                      styles.progressTrack,
                      { backgroundColor: colors.border },
                    ]}
                  >
                    <View
                      style={[
                        styles.progressFill,
                        {
                          width: `${progress}%`,
                          backgroundColor: colors.primary,
                        },
                      ]}
                    />
                  </View>

                  <Text
                    style={[styles.goalMeta, { color: colors.textMuted }]}
                  >
                    {goal.habits_count}{' '}
                    {goal.habits_count === 1 ? 'hábito' : 'hábitos'} ·{' '}
                    {goal.completed_tasks}/{goal.total_tasks} tareas ({progress}
                    %)
                  </Text>
                </View>
              );
            })}
          </View>
        )}
      </View>

      {/* MODAL PARA CREAR / EDITAR OBJETIVO */}
      <Modal visible={goalModalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View
            style={[styles.modalContainer, { backgroundColor: colors.card }]}
          >
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              {editingGoalId !== null ? 'Editar objetivo' : 'Nuevo objetivo'}
            </Text>

            <Text style={[styles.label, { color: colors.textSecondary }]}>
              Título *
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.inputBg,
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="Ej. Mejorar mi condición física"
              placeholderTextColor={colors.textMuted}
              value={goalTitle}
              onChangeText={setGoalTitle}
            />

            <Text style={[styles.label, { color: colors.textSecondary }]}>
              Descripción (opcional)
            </Text>
            <TextInput
              style={[
                styles.input,
                styles.textArea,
                {
                  backgroundColor: colors.inputBg,
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="¿Qué quieres lograr?"
              placeholderTextColor={colors.textMuted}
              value={goalDesc}
              onChangeText={setGoalDesc}
              multiline
            />

            {goalError && (
              <Text style={[styles.errorText, { color: colors.dangerText }]}>
                {goalError}
              </Text>
            )}

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[
                  styles.modalButton,
                  { backgroundColor: colors.cardMuted },
                ]}
                onPress={closeGoalModal}
              >
                <Text style={{ color: colors.textSecondary, fontWeight: '600' }}>
                  Cancelar
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.modalButton,
                  { backgroundColor: colors.primary },
                ]}
                onPress={handleSaveGoal}
              >
                <Text style={{ color: colors.primaryText, fontWeight: '700' }}>
                  {editingGoalId !== null ? 'Guardar cambios' : 'Guardar'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 32 },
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
  bioList: { marginTop: 8, gap: 6 },
  bio: { fontSize: 14, lineHeight: 20 },
  toggleBioButton: { marginTop: 4, alignSelf: 'flex-start' },
  toggleBioText: { fontSize: 13, fontWeight: '600' },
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
  goalsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  addGoalLink: { fontSize: 14, fontWeight: '700' },
  goalsList: { gap: 10, marginTop: 4 },
  goalItem: {
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
  },
  goalTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  goalTitle: { flex: 1, fontSize: 16, fontWeight: '700' },
  goalActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  editGoalText: { fontSize: 12, fontWeight: '600' },
  deleteGoalText: { fontSize: 12, fontWeight: '600' },
  goalDescription: { fontSize: 13, marginTop: 4, lineHeight: 18 },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 10,
    marginBottom: 6,
  },
  progressFill: { height: '100%', borderRadius: 4 },
  goalMeta: { fontSize: 12, fontWeight: '500' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 6, marginTop: 6 },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 8,
  },
  textArea: { minHeight: 72, textAlignVertical: 'top' },
  errorText: { fontSize: 13, marginTop: 4 },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 16 },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
});

export default UserScreen;