import { Tabs } from 'expo-router';
import {
    EventsIcon,
    HabitsIcon,
    RoutineIcon,
    UserIcon,
} from '../../../assets/icons';

const TabsLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#6B7280',
        headerTitleAlign: 'center',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Usuario',
          tabBarIcon: ({ color, size }) => (
            <UserIcon width={size} height={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="routine"
        options={{
          title: 'Rutinario',
          tabBarIcon: ({ color, size }) => (
            <RoutineIcon width={size} height={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="habits"
        options={{
          title: 'Hábitos',
          tabBarIcon: ({ color, size }) => (
            <HabitsIcon width={size} height={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="events"
        options={{
          title: 'Eventos',
          tabBarIcon: ({ color, size }) => (
            <EventsIcon width={size} height={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;