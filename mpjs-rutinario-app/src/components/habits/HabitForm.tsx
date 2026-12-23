import { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { Priority } from '../../types/models';

interface HabitFormProps {
  initialName?: string;
  initialDescription?: string;
  initialPriority?: Priority;
  submitLabel: string;
  onSubmit: (
    name: string,
    description: string,
    priority: Priority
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
  submitLabel,
  onSubmit,
  onCancel,
}: HabitFormProps) => {
  const { colors } = useTheme();
  const [name, setName] = useState(initialName);
  const [description, setDescription] = useState(initialDescription);
  const [priority, setPriority] = useState<Priority>(initialPriority);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    try {
      setError(null);
      await onSubmit(name, description, priority);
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
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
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
    borderColor: '#D1D5DB',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  priorityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  errorText: {
    color: '#DC2626',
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
  cancelButton: {
    backgroundColor: '#F3F4F6',
  },
  saveButton: {
    backgroundColor: '#2563EB',
  },
  cancelText: {
    color: '#374151',
    fontWeight: '600',
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

export default HabitForm;