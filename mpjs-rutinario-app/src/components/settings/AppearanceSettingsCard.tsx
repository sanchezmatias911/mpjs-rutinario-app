import { Switch, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { settingsStyles } from '../../styles/screens/settings.styles';

const AppearanceSettingsCard = () => {
  const { isDark, colors, toggleTheme } = useTheme();

  return (
    <View
      style={[
        commonStyles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[commonStyles.sectionLabel, { color: colors.textMuted }]}>
        APARIENCIA
      </Text>

      <View style={settingsStyles.themeRow}>
        <Text style={[settingsStyles.themeLabel, { color: colors.text }]}>
          Modo oscuro
        </Text>
        <Switch
          value={isDark}
          onValueChange={toggleTheme}
          trackColor={{ false: '#D1D5DB', true: colors.primary }}
          thumbColor="#FFFFFF"
        />
      </View>
    </View>
  );
};

export default AppearanceSettingsCard;