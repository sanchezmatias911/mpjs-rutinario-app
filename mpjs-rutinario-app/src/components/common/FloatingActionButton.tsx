import { Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';

interface FloatingActionButtonProps {
  label: string;
  onPress: () => void;
}

const FloatingActionButton = ({
  label,
  onPress,
}: FloatingActionButtonProps) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[commonStyles.fab, { backgroundColor: colors.primary }]}
      onPress={onPress}
    >
      <Text style={[commonStyles.fabText, { color: colors.primaryText }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export default FloatingActionButton;