import * as SQLite from 'expo-sqlite';
import {
    findUserProfile,
    updateUserProfileRow,
} from '../../database/dao/user.dao';
import { UserProfile } from '../../types/models';

export async function getUserProfile(
  db: SQLite.SQLiteDatabase
): Promise<UserProfile | null> {
  return findUserProfile(db);
}

export async function saveUserProfile(
  db: SQLite.SQLiteDatabase,
  name: string,
  bio: string
): Promise<void> {
  const cleanName = name.trim();
  if (!cleanName) {
    throw new Error('El nombre de usuario no puede estar vacío.');
  }
  await updateUserProfileRow(db, cleanName, bio.trim());
}