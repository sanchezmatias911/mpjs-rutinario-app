import { StyleSheet, Text, View } from 'react-native';

const HabitsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hábitos</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: '600' },
});

export default HabitsScreen;