import * as SQLite from 'expo-sqlite';

export const DB_NAME = 'rutinario.db';

export async function initDatabase(db: SQLite.SQLiteDatabase): Promise<void> {
  // Activar claves foráneas (necesario para ON DELETE CASCADE y ON DELETE SET NULL)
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

    -- Tablas puente para relaciones muchos a muchos (N:M)
    CREATE TABLE IF NOT EXISTS task_habits (
      task_id INTEGER NOT NULL,
      habit_id INTEGER NOT NULL,
      PRIMARY KEY (task_id, habit_id),
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
      FOREIGN KEY (habit_id) REFERENCES habits(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS goal_habits (
      goal_id INTEGER NOT NULL,
      habit_id INTEGER NOT NULL,
      PRIMARY KEY (goal_id, habit_id),
      FOREIGN KEY (goal_id) REFERENCES goals(id) ON DELETE CASCADE,
      FOREIGN KEY (habit_id) REFERENCES habits(id) ON DELETE CASCADE
    );

    -- Perfil inicial por defecto si no existe (nombre vacío para mostrar el onboarding una sola vez)
    INSERT OR IGNORE INTO user_profile (id, name, bio)
    VALUES (1, '', 'Edita tu perfil y construye tus hábitos diarios.');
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

  // Migración automática de vínculos 1:N existentes hacia las tablas puente N:M
  await db.execAsync(`
    INSERT OR IGNORE INTO task_habits (task_id, habit_id)
    SELECT id, habit_id FROM tasks WHERE habit_id IS NOT NULL;

    INSERT OR IGNORE INTO goal_habits (goal_id, habit_id)
    SELECT goal_id, id FROM habits WHERE goal_id IS NOT NULL;
  `);
}