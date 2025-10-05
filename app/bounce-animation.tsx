import { StyleSheet } from 'react-native';
import { useState } from 'react';
import Animated from 'react-native-reanimated';
// TODO: Import BounceIn and BounceOut
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function BounceAnimation() {
  const [mounted, setMounted] = useState(true);

  return (
    <ThemedView style={styles.container}>
      {/* TODO: Add entering and exiting animations */}
      {mounted && (
        <Animated.View 
          onLayout={() => {
            setTimeout(() => setMounted(false), 2000);
            setTimeout(() => setMounted(true), 3000);
          }}
          style={styles.box}
        >
          <ThemedText style={styles.text}>BounceIn / BounceOut</ThemedText>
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
    backgroundColor: '#FF3B30',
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
