import { useState } from 'react';
import {
  Alert,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { commonStyles } from '../../styles/common.styles';

interface WelcomeScreenProps {
  onComplete: (name: string) => Promise<void>;
}

const WelcomeScreen = ({ onComplete }: WelcomeScreenProps) => {
  const { colors } = useTheme();
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContinue = async () => {
    const clean = name.trim();
    if (!clean) {
      Alert.alert('Tu nombre', 'Por favor escribe tu nombre para continuar.');
      return;
    }

    Keyboard.dismiss();
    try {
      setIsSubmitting(true);
      await onComplete(clean);
    } catch (err) {
      Alert.alert(
        'Error',
        err instanceof Error ? err.message : 'No se pudo guardar tu nombre.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          padding: 24,
          paddingBottom: 40,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={{ alignItems: 'center', marginBottom: 32 }}>
          <Image
            source={require('../../../assets/images/icon.png')}
            style={{ width: 110, height: 110, borderRadius: 24, marginBottom: 16 }}
            resizeMode="contain"
          />
          <Text
            style={{
              fontSize: 26,
              fontWeight: '700',
              color: colors.text,
              textAlign: 'center',
            }}
          >
            ¡Bienvenido!
          </Text>
          <Text
            style={{
              fontSize: 15,
              color: colors.textMuted,
              textAlign: 'center',
              marginTop: 6,
            }}
          >
            ¿Cómo te llamas?
          </Text>
        </View>

        <TextInput
          style={[
            commonStyles.input,
            {
              backgroundColor: colors.inputBg,
              borderColor: colors.border,
              color: colors.text,
              marginBottom: 16,
              fontSize: 16,
            },
          ]}
          value={name}
          onChangeText={setName}
          placeholder="Escribe tu nombre..."
          placeholderTextColor={colors.textMuted}
          returnKeyType="done"
          onSubmitEditing={handleContinue}
        />

        <TouchableOpacity
          style={{
            backgroundColor: colors.primary,
            paddingVertical: 14,
            borderRadius: 12,
            alignItems: 'center',
            opacity: isSubmitting || !name.trim() ? 0.6 : 1,
          }}
          onPress={handleContinue}
          disabled={isSubmitting || !name.trim()}
        >
          <Text
            style={{
              color: colors.primaryText,
              fontSize: 16,
              fontWeight: '600',
            }}
          >
            {isSubmitting ? 'Guardando...' : 'Comenzar'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default WelcomeScreen;