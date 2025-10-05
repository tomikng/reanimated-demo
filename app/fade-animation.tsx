import { StyleSheet } from 'react-native';
import { useState } from 'react';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function FadeAnimation() {
  const [mounted, setMounted] = useState(true);

  return (
    <ThemedView style={styles.container}>
      {mounted && (
        <Animated.View 
          entering={FadeIn.duration(1500)} 
          exiting={FadeOut.duration(500)}
          onLayout={() => {
            setTimeout(() => setMounted(false), 2000);
            setTimeout(() => setMounted(true), 3000);
          }}
          style={styles.box}
        >
          <ThemedText style={styles.text}>FadeIn / FadeOut</ThemedText>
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
    backgroundColor: '#007AFF',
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
