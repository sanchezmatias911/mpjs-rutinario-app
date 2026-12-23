import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { EventRecurrence } from '../types/models';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === 'android') {
    try {
      await Notifications.setNotificationChannelAsync('events', {
        name: 'Eventos importantes',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
      });
    } catch (err) {
      console.warn(
        'No se pudo configurar el canal de notificaciones (limitación de Expo Go):',
        err
      );
      return false;
    }
  }

  try {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    return finalStatus === 'granted';
  } catch (err) {
    console.warn('No se pudieron solicitar permisos de notificación:', err);
    return false;
  }
}

export async function scheduleEventNotification(
  title: string,
  description: string,
  dateISO: string,
  timeHHMM: string,
  recurrence: EventRecurrence = 'none'
): Promise<string | null> {
  try {
    const hasPermission = await requestNotificationPermissions();
    if (!hasPermission) return null;

    const [year, month, day] = dateISO.split('-').map(Number);
    const [hour, minute] = timeHHMM.split(':').map(Number);
    const triggerDate = new Date(year, month - 1, day, hour, minute, 0);
    const channelId = Platform.OS === 'android' ? 'events' : undefined;

    let trigger: Notifications.NotificationTriggerInput;

    if (recurrence === 'daily') {
      trigger = {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
        channelId,
      };
    } else if (recurrence === 'weekly') {
      // expo-notifications usa 1 = Domingo ... 7 = Sábado
      const weekday = triggerDate.getDay() + 1;
      trigger = {
        type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
        weekday,
        hour,
        minute,
        channelId,
      };
    } else {
      if (triggerDate.getTime() <= Date.now()) {
        return null;
      }
      trigger = {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: triggerDate,
        channelId,
      };
    }

    return await Notifications.scheduleNotificationAsync({
      content: {
        title: `📅 ${title}`,
        body: description.trim() || 'Tienes un evento importante programado.',
        sound: true,
      },
      trigger,
    });
  } catch (err) {
    console.warn('No se pudo programar la notificación local:', err);
    return null;
  }
}

export async function cancelEventNotification(
  notificationId: string | null
): Promise<void> {
  if (!notificationId) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  } catch (err) {
    console.warn('No se pudo cancelar la notificación:', err);
  }
}