import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { GoalWithProgress } from '../../types/models';
import GoalCard from './GoalCard';
import GoalFormModal from './GoalFormModal';

interface GoalsSectionProps {
  goals: GoalWithProgress[];
  onCreateGoal: (title: string, description: string) => Promise<void>;
  onUpdateGoal: (
    id: number,
    title: string,
    description: string
  ) => Promise<void>;
  onDeleteGoal: (id: number) => Promise<void>;
}

const GoalsSection = ({
  goals,
  onCreateGoal,
  onUpdateGoal,
  onDeleteGoal,
}: GoalsSectionProps) => {
  const { colors } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [editingGoal, setEditingGoal] = useState<GoalWithProgress | null>(null);

  const openNewGoal = () => {
    setEditingGoal(null);
    setModalVisible(true);
  };

  const openEditGoal = (goal: GoalWithProgress) => {
    setEditingGoal(goal);
    setModalVisible(true);
  };

  const handleSave = async (title: string, description: string) => {
    if (editingGoal) {
      await onUpdateGoal(editingGoal.id, title, description);
    } else {
      await onCreateGoal(title, description);
    }
  };

  const confirmDeleteGoal = (id: number) => {
    Alert.alert(
      'Eliminar objetivo',
      '¿Seguro que deseas eliminar este objetivo? Tus hábitos no se borrarán.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => onDeleteGoal(id),
        },
      ]
    );
  };

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View style={styles.goalsHeader}>
        <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
          MiS OBJETIVOS
        </Text>
        <TouchableOpacity onPress={openNewGoal}>
          <Text style={[styles.addGoalLink, { color: colors.primary }]}>
            + Nuevo
          </Text>
        </TouchableOpacity>
      </View>

      {goals.length === 0 ? (
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          No tenes objetivos cargados. Crea uno y vincula tus hábitos para ver tu
          progreso real.
        </Text>
      ) : (
        <View style={styles.goalsList}>
          {goals.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onEdit={openEditGoal}
              onDelete={confirmDeleteGoal}
            />
          ))}
        </View>
      )}

      <GoalFormModal
        visible={modalVisible}
        editingGoal={editingGoal}
        onClose={() => setModalVisible(false)}
        onSave={handleSave}
      />
    </View>
  );
};

const styles = StyleSheet.create({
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
  },
  goalsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  addGoalLink: { fontSize: 14, fontWeight: '700' },
  emptyText: { fontSize: 14, lineHeight: 20 },
  goalsList: { gap: 10, marginTop: 4 },
});

export default GoalsSection;