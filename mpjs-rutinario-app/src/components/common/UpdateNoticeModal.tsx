import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import { CURRENT_UPDATE } from '../../constants/changelog';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';

const LAST_SEEN_UPDATE_KEY = '@rutinario_last_seen_update_id';

const UpdateNoticeModal = () => {
  const { colors } = useTheme();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkUpdateNotice = async () => {
      try {
        const lastSeenId = await AsyncStorage.getItem(LAST_SEEN_UPDATE_KEY);
        if (lastSeenId !== CURRENT_UPDATE.id) {
          setVisible(true);
        }
      } catch {
        // Si falla la lectura, no bloqueamos la app
      }
    };

    checkUpdateNotice();
  }, []);

  const handleDismiss = async () => {
    setVisible(false);
    try {
      await AsyncStorage.setItem(LAST_SEEN_UPDATE_KEY, CURRENT_UPDATE.id);
    } catch {
      // Ignoramos errores de guardado
    }
  };

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <View
        style={[
          commonStyles.modalOverlay,
          { justifyContent: 'center', padding: 20 },
        ]}
      >
        <View
          style={[
            commonStyles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              marginBottom: 0,
            },
          ]}
        >
          <Text style={[commonStyles.modalTitle, { color: colors.text }]}>
            {CURRENT_UPDATE.title}
          </Text>
          <Text
            style={{
              fontSize: 13,
              color: colors.textMuted,
              marginBottom: 12,
              marginTop: -6,
            }}
          >
            Versión {CURRENT_UPDATE.id} · Novedades incluidas:
          </Text>

          <View style={{ gap: 8, marginBottom: 20 }}>
            {CURRENT_UPDATE.features.map((item, index) => (
              <Text
                key={index}
                style={{
                  fontSize: 14,
                  color: colors.textSecondary,
                  lineHeight: 20,
                }}
              >
                • {item}
              </Text>
            ))}
          </View>

          <TouchableOpacity
            style={[
              commonStyles.formButton,
              { flex: 0, backgroundColor: colors.primary },
            ]}
            onPress={handleDismiss}
          >
            <Text style={{ color: colors.primaryText, fontWeight: '700' }}>
              Entendido
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default UpdateNoticeModal;