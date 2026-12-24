import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import UpdateBanner from '../components/common/UpdateBanner';
import UpdateNoticeModal from '../components/common/UpdateNoticeModal';
import WelcomeScreen from '../components/onboarding/WelcomeScreen';
import { ServicesProvider, useServices } from '../context/ServicesContext';
import ThemeProvider, { useTheme } from '../context/ThemeContext';
import { DB_NAME, initDatabase } from '../database/database';

// Mantiene el logo nativo visible hasta que decidamos qué mostrar
SplashScreen.preventAutoHideAsync();

const AppGate = () => {
  const { isDark, colors } = useTheme();
  const { user: userService } = useServices();

  const [isReady, setIsReady] = useState(false);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);

  useEffect(() => {
    const checkProfile = async () => {
      try {
        const profile = await userService.getUserProfile();
        const currentName = profile?.name?.trim() ?? '';
        // Si está vacío o sigue con el valor por defecto antiguo, pedimos el nombre
        setNeedsOnboarding(
          currentName.length === 0 || currentName === 'Tu Nombre'
        );
      } finally {
        setIsReady(true);
        await SplashScreen.hideAsync();
      }
    };

    checkProfile();
  }, [userService]);

  const handleCompleteOnboarding = async (name: string) => {
    const existing = await userService.getUserProfile();
    await userService.saveUserProfile(name, existing?.bio ?? '');
    setNeedsOnboarding(false);
  };

  if (!isReady) {
    return null; // Sigue visible el Splash Screen nativo con el logo
  }

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      {needsOnboarding ? (
        <WelcomeScreen onComplete={handleCompleteOnboarding} />
      ) : (
        <>
          <UpdateBanner />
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
          <UpdateNoticeModal />
        </>
      )}
    </>
  );
};

const RootLayout = () => {
  return (
    <ThemeProvider>
      <SQLiteProvider databaseName={DB_NAME} onInit={initDatabase}>
        <ServicesProvider>
          <AppGate />
        </ServicesProvider>
      </SQLiteProvider>
    </ThemeProvider>
  );
};

export default RootLayout;