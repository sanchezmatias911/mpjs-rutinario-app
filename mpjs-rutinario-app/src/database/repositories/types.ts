import {
    EventRecurrence,
    GoalWithProgress,
    Habit,
    HabitWithStats,
    ImportantEvent,
    Priority,
    Task,
    UserProfile,
} from '../../types/models';

export interface TaskRepository {
  findByDate(date: string): Promise<Task[]>;
  countByDate(
    date: string
  ): Promise<{ total: number; done: number; pending: number }>;
  findDatesWithTasks(): Promise<string[]>;
  insert(
    date: string,
    title: string,
    description: string,
    habitIds: number[]
  ): Promise<number>;
  update(
    id: number,
    title: string,
    description: string,
    habitIds: number[]
  ): Promise<void>;
  updateDoneState(id: number, nextDone: 0 | 1): Promise<void>;
  delete(id: number): Promise<void>;
  findByHabitId(habitId: number): Promise<Task[]>;
}

export interface HabitRepository {
  findAll(): Promise<Habit[]>;
  findAllWithStats(): Promise<HabitWithStats[]>;
  findByIdWithStats(id: number): Promise<HabitWithStats | null>;
  insert(
    name: string,
    description: string,
    priority: Priority,
    goalIds: number[]
  ): Promise<number>;
  update(
    id: number,
    name: string,
    description: string,
    priority: Priority,
    goalIds: number[]
  ): Promise<void>;
  delete(id: number): Promise<void>;
}

export interface GoalRepository {
  findAllWithProgress(): Promise<GoalWithProgress[]>;
  insert(
    title: string,
    description: string,
    habitIds: number[]
  ): Promise<number>;
  update(
    id: number,
    title: string,
    description: string,
    habitIds: number[]
  ): Promise<void>;
  delete(id: number): Promise<void>;
}

export interface UserRepository {
  getProfile(): Promise<UserProfile | null>;
  updateProfile?(name: string, bio: string): Promise<void>;
}

export interface EventRepository {
  findByDate(date: string): Promise<ImportantEvent[]>;
  findById(id: number): Promise<ImportantEvent | null>;
  findDatesWithEvents(): Promise<string[]>;
  insert(
    date: string,
    time: string,
    title: string,
    description: string,
    recurrence: EventRecurrence,
    notificationId: string | null
  ): Promise<number>;
  delete(id: number): Promise<void>;
}