import { useMemo, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';
import { profileCardStyles } from '../../styles/components/ProfileCard.styles';

interface ProfileCardProps {
  name: string;
  bio: string;
}

const ProfileCard = ({ name, bio }: ProfileCardProps) => {
  const { colors } = useTheme();
  const [showAllBio, setShowAllBio] = useState(false);

  const bioLines = useMemo(
    () =>
      bio
        .split(/\r?\n+/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0),
    [bio]
  );

  const visibleBioLines = showAllBio ? bioLines : bioLines.slice(0, 2);
  const hasMoreBio = bioLines.length > 2;
  const hiddenCount = bioLines.length - 2;

  return (
    <View
      style={[
        commonStyles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[commonStyles.sectionLabel, { color: colors.textMuted }]}>
        Lo que pensas de vos
      </Text>
      <Text style={[profileCardStyles.name, { color: colors.text }]}>
        {name || 'Tu Nombre'}
      </Text>

      {bioLines.length > 0 ? (
        <View style={profileCardStyles.bioList}>
          {visibleBioLines.map((line, index) => (
            <Text
              key={index}
              style={[profileCardStyles.bio, { color: colors.textSecondary }]}
            >
              - {line}
            </Text>
          ))}

          {hasMoreBio && (
            <TouchableOpacity
              style={profileCardStyles.toggleBioButton}
              onPress={() => setShowAllBio((prev) => !prev)}
            >
              <Text
                style={[
                  profileCardStyles.toggleBioText,
                  { color: colors.primary },
                ]}
              >
                {showAllBio
                  ? 'Ver menos ▲'
                  : `Ver ${hiddenCount} ${
                      hiddenCount === 1 ? 'frase más' : 'frases más'
                    } ▼`}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <Text style={[profileCardStyles.bio, { color: colors.textSecondary }]}>
          Configura tu descripción desde la pestaña de Ajustes.
        </Text>
      )}
    </View>
  );
};

export default ProfileCard;