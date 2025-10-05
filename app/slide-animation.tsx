import { StyleSheet } from 'react-native';
import { useState } from 'react';
import Animated from 'react-native-reanimated';
// TODO: Import SlideInLeft and SlideOutRight
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function SlideAnimation() {
  const [mounted, setMounted] = useState(true);

  return (
    <ThemedView style={styles.container}>
      {/* TODO: Add entering and exiting animations */}
      {mounted && (
        <Animated.View 
          onLayout={() => {
            setTimeout(() => setMounted(false), 1500);
            setTimeout(() => setMounted(true), 2500);
          }}
          style={styles.box}
        >
          <ThemedText style={styles.text}>SlideInLeft / SlideOutRight</ThemedText>
        </Animated.View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    backgroundColor: '#34C759',
    padding: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 18,
    color: '#FFFFFF',
  },
});
