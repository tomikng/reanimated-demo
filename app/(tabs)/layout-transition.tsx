import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function LayoutTransition() {
  // TODO: Implement Layout Transition examples
  // - LinearTransition for smooth layout changes
  // - SequencedTransition for staggered animations
  // - JumpingTransition for spring-based layout updates
  // - Example: Animated list reordering
  // - Example: Grid layout transitions
  // - Example: Dynamic content insertion/removal with layout animations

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
