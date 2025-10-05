import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function EnteringExiting() {
  // TODO: Implement Entering & Exiting Animations examples
  // - FadeIn, FadeOut animations
  // - SlideInLeft, SlideOutRight, SlideInUp, SlideOutDown
  // - ZoomIn, ZoomOut
  // - BounceIn, BounceOut effects
  // - StretchInX, StretchOutY
  // - Example: Items appearing/disappearing in a list
  // - Example: Modal entrance/exit animations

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
