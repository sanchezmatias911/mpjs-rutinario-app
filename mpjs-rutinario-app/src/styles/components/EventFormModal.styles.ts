import { StyleSheet } from 'react-native';

export const eventFormModalStyles = StyleSheet.create({
  recurrenceRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  recurrenceButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  recurrenceText: {
    fontSize: 13,
    fontWeight: '600',
  },
});