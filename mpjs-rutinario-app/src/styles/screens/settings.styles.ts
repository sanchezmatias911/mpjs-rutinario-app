import { StyleSheet } from 'react-native';

export const settingsStyles = StyleSheet.create({
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  addInput: {
    flex: 1,
    marginBottom: 0,
  },
  addButton: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  cancelEditButton: {
    alignSelf: 'flex-start',
    marginBottom: 10,
    marginTop: -4,
  },
  cancelEditText: {
    fontSize: 13,
    fontWeight: '600',
  },
  phrasesList: {
    gap: 8,
    marginBottom: 16,
  },
  phraseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    gap: 10,
  },
  phraseText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  phraseActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionButton: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  editText: {
    fontSize: 13,
    fontWeight: '600',
  },
  removeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  saveButton: {
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  saveButtonText: {
    fontWeight: '700',
    fontSize: 15,
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  themeLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
});