import { useState } from 'react';
import {
    Keyboard,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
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
        styles.container,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[styles.label, { color: colors.textSecondary }]}>
        Nombre del hábito *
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
        placeholder="Ej. Hacer ejercicio"
        placeholderTextColor={colors.textMuted}
        value={name}
        onChangeText={setName}
      />

      <Text style={[styles.label, { color: colors.textSecondary }]}>
        Descripción / Recordatorio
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
        placeholder="¿Por qué quieres lograr este hábito?"
        placeholderTextColor={colors.textMuted}
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={[styles.label, { color: colors.textSecondary }]}>
        Prioridad
      </Text>
      <View style={styles.priorityRow}>
        {PRIORITIES.map((item) => {
          const isSelected = priority === item.value;
          return (
            <TouchableOpacity
              key={item.value}
              style={[
                styles.priorityButton,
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
                  styles.priorityText,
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
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Vincular a un objetivo (opcional)
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.goalsRow}
          >
            <TouchableOpacity
              style={[
                styles.goalChip,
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
                  styles.goalChipText,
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
                    styles.goalChip,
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
                      styles.goalChipText,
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
        <Text style={[styles.errorText, { color: colors.dangerText }]}>
          {error}
        </Text>
      )}

      <View style={styles.actions}>
        {onCancel && (
          <TouchableOpacity
            style={[
              styles.button,
              styles.cancelButton,
              { backgroundColor: colors.cardMuted },
            ]}
            onPress={onCancel}
          >
            <Text style={[styles.cancelText, { color: colors.textSecondary }]}>
              Cancelar
            </Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[
            styles.button,
            styles.saveButton,
            { backgroundColor: colors.primary },
          ]}
          onPress={handleSave}
        >
          <Text style={[styles.saveText, { color: colors.primaryText }]}>
            {submitLabel}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  textArea: {
    minHeight: 84,
    textAlignVertical: 'top',
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  priorityText: {
    fontSize: 14,
    fontWeight: '600',
  },
  goalsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 4,
  },
  goalChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  goalChipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 13,
    marginTop: 10,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButton: {},
  saveButton: {},
  cancelText: {
    fontWeight: '600',
  },
  saveText: {
    fontWeight: '700',
  },
});

export default HabitForm;