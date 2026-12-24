import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { ServicesProvider } from '../context/ServicesContext';
import ThemeProvider, { useTheme } from '../context/ThemeContext';
import { DB_NAME, initDatabase } from '../database/database';

const AppStack = () => {
  const { isDark, colors } = useTheme();

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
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
        <Stack.Screen
          name="profile/edit"
          options={{ title: 'Editar perfil', headerBackTitle: 'Volver' }}
        />
      </Stack>
    </>
  );
};

const RootLayout = () => {
  return (
    <ThemeProvider>
      <SQLiteProvider databaseName={DB_NAME} onInit={initDatabase}>
        <ServicesProvider>
          <AppStack />
        </ServicesProvider>
      </SQLiteProvider>
    </ThemeProvider>
  );
};

export default RootLayout;