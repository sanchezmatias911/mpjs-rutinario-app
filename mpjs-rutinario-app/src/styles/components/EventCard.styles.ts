import { StyleSheet } from 'react-native';

export const eventCardStyles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
  },
  timeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 12,
  },
  timeText: {
    fontWeight: '700',
    fontSize: 13,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    marginTop: 4,
  },
  notifStatus: {
    fontSize: 12,
    marginTop: 6,
  },
  deleteButton: {
    paddingLeft: 10,
    paddingVertical: 2,
  },
  deleteText: {
    fontSize: 12,
    fontWeight: '600',
  },
});