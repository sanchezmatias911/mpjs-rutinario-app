import * as SQLite from 'expo-sqlite';
import {
    deleteEventRow,
    findDatesWithEvents,
    findEventById,
    findEventsByDate,
    insertEvent,
} from '../dao/events.dao';
import {
    deleteGoal,
    getGoalsWithProgress,
    insertGoal,
    updateGoalRow,
} from '../dao/goals.dao';
import {
    deleteHabitRow,
    findAllHabits,
    findHabitByIdWithStats,
    findHabitsWithStats,
    insertHabit,
    updateHabitRow,
} from '../dao/habits.dao';
import {
    countTasksByDate,
    deleteTaskRow,
    findDatesWithTasks,
    findTasksByDate,
    findTasksByHabitId,
    insertTask,
    updateTaskDoneState,
    updateTaskRow,
} from '../dao/task.dao';
import { findUserProfile, updateUserProfileRow } from '../dao/user.dao';
import {
    EventRepository,
    GoalRepository,
    HabitRepository,
    TaskRepository,
    UserRepository,
} from '../repositories/types';

export const createSqliteTaskRepository = (
  db: SQLite.SQLiteDatabase
): TaskRepository => ({
  findByDate: (date) => findTasksByDate(db, date),
  countByDate: (date) => countTasksByDate(db, date),
  findDatesWithTasks: () => findDatesWithTasks(db),
  insert: (date, title, description, habitIds) =>
    insertTask(db, date, title, description, habitIds),
  update: (id, title, description, habitIds) =>
    updateTaskRow(db, id, title, description, habitIds),
  updateDoneState: (id, nextDone) => updateTaskDoneState(db, id, nextDone),
  delete: (id) => deleteTaskRow(db, id),
  findByHabitId: (habitId) => findTasksByHabitId(db, habitId),
});

export const createSqliteHabitRepository = (
  db: SQLite.SQLiteDatabase
): HabitRepository => ({
  findAll: () => findAllHabits(db),
  findAllWithStats: () => findHabitsWithStats(db),
  findByIdWithStats: (id) => findHabitByIdWithStats(db, id),
  insert: (name, description, priority, goalIds) =>
    insertHabit(db, name, description, priority, goalIds),
  update: (id, name, description, priority, goalIds) =>
    updateHabitRow(db, id, name, description, priority, goalIds),
  delete: (id) => deleteHabitRow(db, id),
});

export const createSqliteGoalRepository = (
  db: SQLite.SQLiteDatabase
): GoalRepository => ({
  findAllWithProgress: () => getGoalsWithProgress(db),
  insert: (title, description, habitIds) =>
    insertGoal(db, title, description, habitIds),
  update: (id, title, description, habitIds) =>
    updateGoalRow(db, id, title, description, habitIds),
  delete: (id) => deleteGoal(db, id),
});

export const createSqliteUserRepository = (
  db: SQLite.SQLiteDatabase
): UserRepository => ({
  getProfile: () => findUserProfile(db),
  updateProfile: (name, bio) => updateUserProfileRow(db, name, bio),
});

export const createSqliteEventRepository = (
  db: SQLite.SQLiteDatabase
): EventRepository => ({
  findByDate: (date) => findEventsByDate(db, date),
  findById: (id) => findEventById(db, id),
  findDatesWithEvents: () => findDatesWithEvents(db),
  insert: (date, time, title, description, recurrence, notificationId) =>
    insertEvent(db, date, time, title, description, recurrence, notificationId),
  delete: (id) => deleteEventRow(db, id),
});