export type Priority = 1 | 2 | 3; 

export interface UserProfile {
  id: number;
  name: string;
  bio: string;
  updated_at: string;
}

export interface Habit {
  id: number;
  name: string;
  description: string;
  priority: Priority;
  created_at: string;
}

export interface HabitWithStats extends Habit {
  completed_count: number;
  pending_count: number;
  last_completed_date: string | null;
  goal_id?: number | null;
  goal_title?: string | null;
}


export interface Task {
  id: number;
  date: string; 
  title: string;
  description: string;
  is_done: 0 | 1;
  habit_id: number | null;
  habit_name?: string | null; // Útil cuando hacemos JOIN con habits
  completed_at: string | null;
  created_at: string;
}

export interface ImportantEvent {
  id: number;
  date: string;
  time: string; 
  title: string;
  description: string;
  notification_id: string | null;
  created_at: string;
}

export type EventRecurrence = 'none' | 'daily' | 'weekly';

export interface ImportantEvent {
  id: number;
  date: string; // 'YYYY-MM-DD'
  time: string; // 'HH:MM'
  title: string;
  description: string;
  recurrence: EventRecurrence;
  notification_id: string | null;
  created_at: string;
}

export interface Goal {
  id: number;
  title: string;
  description: string;
  created_at: string;
}

export interface GoalWithProgress extends Goal {
  habits_count: number;
  completed_tasks: number;
  total_tasks: number;
}