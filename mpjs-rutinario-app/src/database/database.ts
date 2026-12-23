import * as SQLite from 'expo-sqlite';

export const DB_NAME = 'rutinario.db';

export async function initDatabase(db: SQLite.SQLiteDatabase): Promise<void> {
  // Activar claves foráneas (necesario para ON DELETE SET NULL en tasks.habit_id y habits.goal_id)
  await db.execAsync('PRAGMA foreign_keys = ON;');
  await db.execAsync('PRAGMA journal_mode = WAL;');

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS user_profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      name TEXT NOT NULL,
      bio TEXT DEFAULT '',
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS goals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS habits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT DEFAULT '',
      priority INTEGER NOT NULL DEFAULT 2,
      goal_id INTEGER NULL,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (goal_id) REFERENCES goals(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      is_done INTEGER NOT NULL DEFAULT 0,
      habit_id INTEGER NULL,
      completed_at TEXT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (habit_id) REFERENCES habits(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      time TEXT DEFAULT '09:00',
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      notification_id TEXT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );

    -- Perfil inicial por defecto si no existe
    INSERT OR IGNORE INTO user_profile (id, name, bio)
    VALUES (1, 'Tu Nombre', 'Edita tu perfil y construye tus hábitos diarios.');
  `);

  try {
    await db.execAsync(
      "ALTER TABLE events ADD COLUMN recurrence TEXT DEFAULT 'none';"
    );
  } catch {
    // La columna ya existe
  }

  try {
    await db.execAsync(
      'ALTER TABLE habits ADD COLUMN goal_id INTEGER NULL REFERENCES goals(id) ON DELETE SET NULL;'
    );
  } catch {
    // La columna ya existe
  }
}