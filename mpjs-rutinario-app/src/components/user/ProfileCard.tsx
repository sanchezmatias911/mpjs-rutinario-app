import { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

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
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
        Lo que pensas de vos
      </Text>
      <Text style={[styles.name, { color: colors.text }]}>
        {name || 'Tu Nombre'}
      </Text>

      {bioLines.length > 0 ? (
        <View style={styles.bioList}>
          {visibleBioLines.map((line, index) => (
            <Text
              key={index}
              style={[styles.bio, { color: colors.textSecondary }]}
            >
              - {line}
            </Text>
          ))}

          {hasMoreBio && (
            <TouchableOpacity
              style={styles.toggleBioButton}
              onPress={() => setShowAllBio((prev) => !prev)}
            >
              <Text style={[styles.toggleBioText, { color: colors.primary }]}>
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
        <Text style={[styles.bio, { color: colors.textSecondary }]}>
          Configura tu descripción desde la pestaña de Ajustes.
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  name: { fontSize: 22, fontWeight: '700' },
  bioList: { marginTop: 8, gap: 6 },
  bio: { fontSize: 14, lineHeight: 20 },
  toggleBioButton: { marginTop: 4, alignSelf: 'flex-start' },
  toggleBioText: { fontSize: 13, fontWeight: '600' },
});

export default ProfileCard;