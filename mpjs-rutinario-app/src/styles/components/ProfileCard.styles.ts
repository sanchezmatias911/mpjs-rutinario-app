import { StyleSheet } from 'react-native';

export const profileCardStyles = StyleSheet.create({
  name: {
    fontSize: 22,
    fontWeight: '700',
  },
  bioList: {
    marginTop: 8,
    gap: 6,
  },
  bio: {
    fontSize: 14,
    lineHeight: 20,
  },
  toggleBioButton: {
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  toggleBioText: {
    fontSize: 13,
    fontWeight: '600',
  },
});