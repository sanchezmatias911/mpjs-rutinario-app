import { useSQLiteContext } from 'expo-sqlite';
import { createContext, ReactNode, useContext, useMemo } from 'react';
import {
    createEventService,
    EventService,
} from '../database/service/events.service';
import {
    createGoalService,
    GoalService,
} from '../database/service/goals.service';
import {
    createHabitService,
    HabitService,
} from '../database/service/habits.service';
import {
    createTaskService,
    TaskService,
} from '../database/service/task.sevice';
import {
    createUserService,
    UserService,
} from '../database/service/user.service';
import {
    createSqliteEventRepository,
    createSqliteGoalRepository,
    createSqliteHabitRepository,
    createSqliteTaskRepository,
    createSqliteUserRepository,
} from '../database/sqlite/repositories';

interface ServicesContextValue {
  tasks: TaskService;
  habits: HabitService;
  goals: GoalService;
  user: UserService;
  events: EventService;
}

const ServicesContext = createContext<ServicesContextValue | null>(null);

export const ServicesProvider = ({ children }: { children: ReactNode }) => {
  const db = useSQLiteContext();

  const value = useMemo<ServicesContextValue>(() => {
    const taskRepo = createSqliteTaskRepository(db);
    const habitRepo = createSqliteHabitRepository(db);
    const goalRepo = createSqliteGoalRepository(db);
    const userRepo = createSqliteUserRepository(db);
    const eventRepo = createSqliteEventRepository(db);

    return {
      tasks: createTaskService(taskRepo),
      habits: createHabitService(habitRepo),
      goals: createGoalService(goalRepo),
      user: createUserService(userRepo),
      events: createEventService(eventRepo),
    };
  }, [db]);

  return (
    <ServicesContext.Provider value={value}>
      {children}
    </ServicesContext.Provider>
  );
};

export const useServices = (): ServicesContextValue => {
  const ctx = useContext(ServicesContext);
  if (!ctx) {
    throw new Error('useServices debe usarse dentro de <ServicesProvider>.');
  }
  return ctx;
};