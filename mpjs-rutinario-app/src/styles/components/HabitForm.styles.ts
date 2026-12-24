import { StyleSheet } from 'react-native';

export const habitFormStyles = StyleSheet.create({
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
    paddingVertical: 4,
  },
  textArea: {
    minHeight: 84,
    textAlignVertical: 'top',
  },
});