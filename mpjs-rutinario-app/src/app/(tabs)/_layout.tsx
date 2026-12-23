import { Tabs } from 'expo-router';
import {
  ConfiguracionIcon,
  EventsIcon,
  HabitsIcon,
  RoutineIcon,
  UserIcon,
} from '../../../assets/icons';
import { useTheme } from '../../context/ThemeContext';

const TabsLayout = () => {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.tabBarInactive,
        tabBarStyle: {
          backgroundColor: colors.tabBarBg,
          borderTopColor: colors.border,
        },
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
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
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Ajustes',
          tabBarIcon: ({ color, size }) => (
           <ConfiguracionIcon width={size} height={size} color={color} /> 
            
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;