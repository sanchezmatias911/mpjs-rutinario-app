import { Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';

interface EmptyStateProps {
  title: string;
  subtitle: string;
}

const EmptyState = ({ title, subtitle }: EmptyStateProps) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        commonStyles.emptyBox,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[commonStyles.emptyTitle, { color: colors.text }]}>
        {title}
      </Text>
      <Text style={[commonStyles.emptySubtitle, { color: colors.textMuted }]}>
        {subtitle}
      </Text>
    </View>
  );
};

export default EmptyState;