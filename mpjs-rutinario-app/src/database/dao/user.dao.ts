import * as SQLite from 'expo-sqlite';
import { UserProfile } from '../../types/models';

export async function findUserProfile(
  db: SQLite.SQLiteDatabase
): Promise<UserProfile | null> {
  return db.getFirstAsync<UserProfile>(
    'SELECT * FROM user_profile WHERE id = 1;'
  );
}

export async function updateUserProfileRow(
  db: SQLite.SQLiteDatabase,
  name: string,
  bio: string
): Promise<void> {
  await db.runAsync(
    `UPDATE user_profile
     SET name = ?, bio = ?, updated_at = datetime('now')
     WHERE id = 1;`,
    [name, bio]
  );
}