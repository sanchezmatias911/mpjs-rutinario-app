import { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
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
    <View style={styles.container}>
      <Text style={styles.label}>Nombre del hábito *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. Hacer ejercicio"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Descripción / Recordatorio</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="¿Por qué quieres lograr este hábito?"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Prioridad</Text>
      <View style={styles.priorityRow}>
        {PRIORITIES.map((item) => {
          const isSelected = priority === item.value;
          return (
            <TouchableOpacity
              key={item.value}
              style={[
                styles.priorityButton,
                isSelected && styles.priorityButtonSelected,
              ]}
              onPress={() => setPriority(item.value)}
            >
              <Text
                style={[
                  styles.priorityText,
                  isSelected && styles.priorityTextSelected,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {error && <Text style={styles.errorText}>{error}</Text>}

      <View style={styles.actions}>
        {onCancel && (
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={onCancel}
          >
            <Text style={styles.cancelText}>Cancelar</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.button, styles.saveButton]}
          onPress={handleSave}
        >
          <Text style={styles.saveText}>{submitLabel}</Text>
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
  priorityButtonSelected: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  priorityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  priorityTextSelected: {
    color: '#FFFFFF',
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