import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';

export type TaskFilter = 'pending' | 'done';

interface TaskFilterTabsProps {
  activeTab: TaskFilter;
  pendingCount: number;
  doneCount: number;
  onChange: (tab: TaskFilter) => void;
}

const TaskFilterTabs = ({
  activeTab,
  pendingCount,
  doneCount,
  onChange,
}: TaskFilterTabsProps) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        commonStyles.segmentedBox,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <TouchableOpacity
        style={[
          commonStyles.segmentButton,
          activeTab === 'pending' && { backgroundColor: colors.primary },
        ]}
        onPress={() => onChange('pending')}
      >
        <Text
          style={[
            commonStyles.segmentText,
            {
              color:
                activeTab === 'pending'
                  ? colors.primaryText
                  : colors.textSecondary,
            },
          ]}
        >
          Pendientes ({pendingCount})
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          commonStyles.segmentButton,
          activeTab === 'done' && { backgroundColor: '#16A34A' },
        ]}
        onPress={() => onChange('done')}
      >
        <Text
          style={[
            commonStyles.segmentText,
            {
              color: activeTab === 'done' ? '#FFFFFF' : colors.textSecondary,
            },
          ]}
        >
          Hechas ({doneCount})
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TaskFilterTabs;