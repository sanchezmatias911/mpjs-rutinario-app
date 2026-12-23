import { StyleSheet } from 'react-native';

export const goalsSectionStyles = StyleSheet.create({
  goalsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  addGoalLink: {
    fontSize: 14,
    fontWeight: '700',
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
  },
  goalsList: {
    gap: 10,
    marginTop: 4,
  },
});