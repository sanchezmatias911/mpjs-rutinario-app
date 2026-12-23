import { StyleSheet } from 'react-native';

export const goalCardStyles = StyleSheet.create({
  goalItem: {
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
  },
  goalTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  goalTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
  },
  goalActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
  },
  goalDescription: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 10,
    marginBottom: 6,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  goalMeta: {
    fontSize: 12,
    fontWeight: '500',
  },
});