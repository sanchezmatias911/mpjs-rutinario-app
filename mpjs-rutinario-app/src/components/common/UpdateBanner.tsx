import * as Updates from 'expo-updates';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

type UpdateStatus = 'idle' | 'checking' | 'downloading' | 'reloading';

const UpdateBanner = () => {
  const { colors } = useTheme();
  const [status, setStatus] = useState<UpdateStatus>('idle');

  useEffect(() => {
    // En desarrollo local (Expo Go / Metro) no existen actualizaciones OTA
    if (__DEV__ || !Updates.isEnabled) return;

    const checkForUpdates = async () => {
      try {
        setStatus('checking');
        const update = await Updates.checkForUpdateAsync();

        if (update.isAvailable) {
          setStatus('downloading');
          await Updates.fetchUpdateAsync();
          setStatus('reloading');
          await Updates.reloadAsync();
        } else {
          setStatus('idle');
        }
      } catch {
        // Si no hay internet o falla la verificación, no interrumpimos la app
        setStatus('idle');
      }
    };

    checkForUpdates();
  }, []);

  // No mostramos nada si no está descargando ni aplicando una actualización
  if (status === 'idle' || status === 'checking') return null;

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        backgroundColor: colors.primary,
        paddingVertical: 10,
        paddingHorizontal: 16,
      }}
    >
      <ActivityIndicator size="small" color={colors.primaryText} />
      <Text
        style={{
          color: colors.primaryText,
          fontSize: 13,
          fontWeight: '600',
        }}
      >
        {status === 'downloading'
          ? 'Descargando actualización...'
          : 'Aplicando actualización...'}
      </Text>
    </View>
  );
};

export default UpdateBanner;