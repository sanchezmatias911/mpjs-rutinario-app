import { useState } from 'react';
import {
    Keyboard,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { habitFormStyles } from '../../styles/components/HabitForm.styles';
import { Goal, Priority } from '../../types/models';

interface HabitFormProps {
  initialName?: string;
  initialDescription?: string;
  initialPriority?: Priority;
  initialGoalId?: number | null;
  goals?: Goal[];
  submitLabel: string;
  onSubmit: (
    name: string,
    description: string,
    priority: Priority,
    goalId: number | null
  ) => Promise<void>;
  onCancel?: () => void;
}

const PRIORITIES: { value: Priority; label: string }[] = [
  { value: 1, label: 'Alta' },
  { value: 2, label: 'Media' },
  { value: 3, label: 'Baja' },
];

const HabitForm = ({
  initialName = '',
  initialDescription = '',
  initialPriority = 2,
  initialGoalId = null,
  goals = [],
  submitLabel,
  onSubmit,
  onCancel,
}: HabitFormProps) => {
  const { colors } = useTheme();
  const [name, setName] = useState(initialName);
  const [description, setDescription] = useState(initialDescription);
  const [priority, setPriority] = useState<Priority>(initialPriority);
  const [selectedGoalId, setSelectedGoalId] = useState<number | null>(
    initialGoalId
  );
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    Keyboard.dismiss();
    try {
      setError(null);
      await onSubmit(name, description, priority, selectedGoalId);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo guardar el hábito.'
      );
    }
  };

  return (
    <View
      style={[
        commonStyles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[commonStyles.label, { color: colors.textSecondary }]}>
        Nombre del hábito *
      </Text>
      <TextInput
        style={[
          commonStyles.input,
          {
            backgroundColor: colors.inputBg,
            borderColor: colors.border,
            color: colors.text,
          },
        ]}
        placeholder="Ej. Hacer ejercicio"
        placeholderTextColor={colors.textMuted}
        value={name}
        onChangeText={setName}
      />

      <Text style={[commonStyles.label, { color: colors.textSecondary }]}>
        Descripción / Recordatorio
      </Text>
      <TextInput
        style={[
          commonStyles.input,
          habitFormStyles.textArea,
          {
            backgroundColor: colors.inputBg,
            borderColor: colors.border,
            color: colors.text,
          },
        ]}
        placeholder="¿Por qué quieres lograr este hábito?"
        placeholderTextColor={colors.textMuted}
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={[commonStyles.label, { color: colors.textSecondary }]}>
        Prioridad
      </Text>
      <View style={habitFormStyles.priorityRow}>
        {PRIORITIES.map((item) => {
          const isSelected = priority === item.value;
          return (
            <TouchableOpacity
              key={item.value}
              style={[
                habitFormStyles.priorityButton,
                {
                  backgroundColor: isSelected
                    ? colors.primary
                    : colors.cardMuted,
                  borderColor: isSelected ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setPriority(item.value)}
            >
              <Text
                style={[
                  habitFormStyles.priorityText,
                  {
                    color: isSelected
                      ? colors.primaryText
                      : colors.textSecondary,
                  },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {goals.length > 0 && (
        <>
          <Text style={[commonStyles.label, { color: colors.textSecondary }]}>
            Vincular a un objetivo (opcional)
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={habitFormStyles.goalsRow}
          >
            <TouchableOpacity
              style={[
                commonStyles.chip,
                {
                  backgroundColor:
                    selectedGoalId === null ? colors.primary : colors.cardMuted,
                  borderColor:
                    selectedGoalId === null ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setSelectedGoalId(null)}
            >
              <Text
                style={[
                  commonStyles.chipText,
                  {
                    color:
                      selectedGoalId === null
                        ? colors.primaryText
                        : colors.textSecondary,
                  },
                ]}
              >
                Ninguno
              </Text>
            </TouchableOpacity>

            {goals.map((goal) => {
              const isSelected = selectedGoalId === goal.id;
              return (
                <TouchableOpacity
                  key={goal.id}
                  style={[
                    commonStyles.chip,
                    {
                      backgroundColor: isSelected
                        ? colors.primary
                        : colors.cardMuted,
                      borderColor: isSelected ? colors.primary : colors.border,
                    },
                  ]}
                  onPress={() => setSelectedGoalId(goal.id)}
                >
                  <Text
                    style={[
                      commonStyles.chipText,
                      {
                        color: isSelected
                          ? colors.primaryText
                          : colors.textSecondary,
                      },
                    ]}
                  >
                    {goal.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </>
      )}

      {error && (
        <Text style={[commonStyles.errorText, { color: colors.dangerText }]}>
          {error}
        </Text>
      )}

      <View style={commonStyles.formActions}>
        {onCancel && (
          <TouchableOpacity
            style={[
              commonStyles.formButton,
              { backgroundColor: colors.cardMuted },
            ]}
            onPress={onCancel}
          >
            <Text style={{ color: colors.textSecondary, fontWeight: '600' }}>
              Cancelar
            </Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[
            commonStyles.formButton,
            { backgroundColor: colors.primary },
          ]}
          onPress={handleSave}
        >
          <Text style={{ color: colors.primaryText, fontWeight: '700' }}>
            {submitLabel}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HabitForm;