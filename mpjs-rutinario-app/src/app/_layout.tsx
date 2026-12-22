import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { DB_NAME, initDatabase } from '../database/database';

const RootLayout = () => {
  return (
    <SQLiteProvider databaseName={DB_NAME} onInit={initDatabase}>
      <StatusBar style="dark" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="day/[date]"
          options={{ title: 'Tareas del día', headerBackTitle: 'Volver' }}
        />
        <Stack.Screen
          name="habit/[id]"
          options={{ title: 'Detalle del hábito', headerBackTitle: 'Volver' }}
        />
        <Stack.Screen
          name="habit/new"
          options={{ title: 'Nuevo hábito', presentation: 'modal' }}
        />
      </Stack>
    </SQLiteProvider>
  );
};

export default RootLayout;