import { ScrollView, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';

export interface ChipItem {
  id: number;
  label: string;
}

interface MultiChipSelectorProps {
  items: ChipItem[];
  selectedIds: number[];
  onToggle: (id: number) => void;
}

const MultiChipSelector = ({
  items,
  selectedIds,
  onToggle,
}: MultiChipSelectorProps) => {
  const { colors } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ paddingVertical: 4 }}
    >
      {items.map((item) => {
        const isSelected = selectedIds.includes(item.id);
        return (
          <TouchableOpacity
            key={item.id}
            style={[
              commonStyles.chip,
              {
                backgroundColor: isSelected ? colors.primary : colors.cardMuted,
                borderColor: isSelected ? colors.primary : colors.border,
              },
            ]}
            onPress={() => onToggle(item.id)}
          >
            <Text
              style={[
                commonStyles.chipText,
                {
                  color: isSelected
                    ? colors.primaryText
                    : colors.textSecondary,
                },
              ]}
            >
              {isSelected ? `✓ ${item.label}` : item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export default MultiChipSelector;