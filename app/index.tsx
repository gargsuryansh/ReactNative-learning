import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Link } from 'expo-router';

const Index = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Heyy Ashuu 👋</Text>

      <Link href="/profile" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Go to Profile</Text>
        </Pressable>
      </Link>

      <Link href="/about" asChild>
        <Pressable style={[styles.button, styles.secondaryButton]}>
          <Text style={styles.buttonText}>Check Tabs</Text>
        </Pressable>
      </Link>
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a', // dark blue
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#38bdf8', // neon blue
    marginBottom: 40,
  },
button: {
  backgroundColor: '#22c55e',
  paddingVertical: 12,
  paddingHorizontal: 30,
  borderRadius: 12,
  marginTop: 20,
  width: 200,
  alignItems: 'center',

  // cross-platform shadow
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 4,


},

  secondaryButton: {
    backgroundColor: '#6366f1', // purple
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
});
