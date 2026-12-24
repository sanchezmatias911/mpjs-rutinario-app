import { StyleSheet } from 'react-native';

export const habitDetailStyles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundText: {
    fontSize: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
  },
  description: {
    fontSize: 15,
    marginTop: 8,
    lineHeight: 21,
  },
  priorityText: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
  },
  goalBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 6,
  },
  statusText: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 12,
  },
  historyItem: {
    marginBottom: 8,
  },
  historyDate: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  actions: {
    gap: 10,
    marginBottom: 24,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  deleteButton: {
    borderWidth: 1,
  },
  buttonText: {
    fontWeight: '700',
    fontSize: 15,
  },
});