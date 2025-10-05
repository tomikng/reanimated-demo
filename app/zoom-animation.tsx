import { StyleSheet } from 'react-native';
import { useState } from 'react';
import Animated, { ZoomIn, ZoomOut } from 'react-native-reanimated';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ZoomAnimation() {
  const [mounted, setMounted] = useState(true);

  return (
    <ThemedView style={styles.container}>
      {mounted && (
        <Animated.View 
          entering={ZoomIn.duration(1000)} 
          exiting={ZoomOut.duration(400)}
          onLayout={() => {
            setTimeout(() => setMounted(false), 1500);
            setTimeout(() => setMounted(true), 2300);
          }}
          style={styles.box}
        >
          <ThemedText style={styles.text}>ZoomIn / ZoomOut</ThemedText>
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
    backgroundColor: '#FF9500',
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
