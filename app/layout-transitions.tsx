import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import Animated from 'react-native-reanimated';
// TODO: Import LinearTransition
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function LayoutTransitions() {
  const [reverse, setReverse] = useState(false);

  const boxes = [
    { id: 1, color: '#007AFF', label: 'Box 1' },
    { id: 2, color: '#34C759', label: 'Box 2' },
    { id: 3, color: '#FF9500', label: 'Box 3' },
    { id: 4, color: '#FF3B30', label: 'Box 4' },
  ];

  const orderedBoxes = reverse ? [...boxes].reverse() : boxes;

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => setReverse(!reverse)}
      >
        <ThemedText style={styles.buttonText}>Reverse Order</ThemedText>
      </TouchableOpacity>

      <View style={styles.boxContainer}>
        {/* TODO: Add layout animation */}
        {orderedBoxes.map((box) => (
          <Animated.View
            key={box.id}
            style={[styles.box, { backgroundColor: box.color }]}
          >
            <ThemedText style={styles.boxText}>{box.label}</ThemedText>
          </Animated.View>
        ))}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  boxContainer: {
    gap: 12,
  },
  box: {
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
