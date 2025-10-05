import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function SharedValues() {
  // TODO: Implement Shared Values examples
  // - useSharedValue basics
  // - useDerivedValue for computed values
  // - Sharing values between components
  // - Example: Synchronized animations
  // - Example: Animated counter with shared value
  // - Example: Interactive controls affecting multiple elements

  return (
    <ThemedView style={styles.container}>
      <View style={styles.placeholder}>
        <ThemedText style={styles.todoText}>TODO: Add examples here</ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  todoText: {
    fontSize: 16,
    opacity: 0.6,
  },
});
