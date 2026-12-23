import { useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { goalsSectionStyles } from '../../styles/components/GoalsSection.styles';
import { GoalWithProgress, Habit } from '../../types/models';
import GoalCard from './GoalCard';
import GoalFormModal from './GoalFormModal';

interface GoalsSectionProps {
  goals: GoalWithProgress[];
  habits: Habit[];
  onCreateGoal: (
    title: string,
    description: string,
    habitIds: number[]
  ) => Promise<void>;
  onUpdateGoal: (
    id: number,
    title: string,
    description: string,
    habitIds: number[]
  ) => Promise<void>;
  onDeleteGoal: (id: number) => Promise<void>;
}

const GoalsSection = ({
  goals,
  habits,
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

  const handleSave = async (
    title: string,
    description: string,
    habitIds: number[]
  ) => {
    if (editingGoal) {
      await onUpdateGoal(editingGoal.id, title, description, habitIds);
    } else {
      await onCreateGoal(title, description, habitIds);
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
        commonStyles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View style={goalsSectionStyles.goalsHeader}>
        <Text style={[commonStyles.sectionLabel, { color: colors.textMuted }]}>
          MIS OBJETIVOS
        </Text>
        <TouchableOpacity onPress={openNewGoal}>
          <Text
            style={[goalsSectionStyles.addGoalLink, { color: colors.primary }]}
          >
            + Nuevo
          </Text>
        </TouchableOpacity>
      </View>

      {goals.length === 0 ? (
        <Text
          style={[
            goalsSectionStyles.emptyText,
            { color: colors.textSecondary },
          ]}
        >
          No tenes objetivos cargados. Crea uno y vincula tus hábitos para ver
          tu progreso real.
        </Text>
      ) : (
        <View style={goalsSectionStyles.goalsList}>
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
        habits={habits}
        editingGoal={editingGoal}
        onClose={() => setModalVisible(false)}
        onSave={handleSave}
      />
    </View>
  );
};

export default GoalsSection;