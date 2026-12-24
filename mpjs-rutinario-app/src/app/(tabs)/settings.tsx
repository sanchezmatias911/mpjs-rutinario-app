import { useRouter } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import AppearanceSettingsCard from '../../components/settings/AppearanceSettingsCard';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';

const SettingsScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <ScrollView
      style={[
        commonStyles.scrollContainer,
        { backgroundColor: colors.background },
      ]}
      contentContainerStyle={commonStyles.scrollContent}
    >
      <View
        style={[
          commonStyles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Text style={[commonStyles.sectionLabel, { color: colors.textMuted }]}>
          CUENTA
        </Text>

        <TouchableOpacity
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: 12,
          }}
          onPress={() => router.push('/profile/edit')}
        >
          <View>
            <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text }}>
              Editar perfil
            </Text>
            <Text style={{ fontSize: 13, color: colors.textMuted, marginTop: 2 }}>
              Modifica tu nombre y tus frases personales
            </Text>
          </View>
          <Text style={{ fontSize: 18, color: colors.textMuted }}>›</Text>
        </TouchableOpacity>
      </View>

      <AppearanceSettingsCard />
    </ScrollView>
  );
};

export default SettingsScreen;