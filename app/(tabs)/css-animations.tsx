import { StyleSheet, View } from 'react-native';
import { useEffect } from 'react';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withRepeat,
  withSequence,
  Easing
} from 'react-native-reanimated';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

// CSS-like keyframes
const pulse = {
  "0%": { scale: 1, opacity: 1 },
  "50%": { scale: 1.5, opacity: 0.7 },
  "100%": { scale: 1, opacity: 1 },
};

export default function CSSAnimations() {

  return (
    <ThemedView style={styles.container}>
      <View style={styles.animationArea}>
        <Animated.View style={[styles.box, {
            animationName: pulse,
            animationDuration: '2s',
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
            animationDirection: 'alternate',
        }]} />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  codeBox: {
    backgroundColor: '#1E1E1E',
    padding: 16,
    borderRadius: 12,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#3A3A3C',
  },
  code: {
    color: '#D4D4D4',
    fontSize: 12,
    fontFamily: 'monospace',
    lineHeight: 18,
  },
  codeEmpty: {
    height: 8,
  },
  codeHighlight: {
    color: '#4EC9B0',
    fontSize: 13,
    fontFamily: 'monospace',
    lineHeight: 18,
    fontWeight: '600',
  },
  animationArea: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#007AFF',
  },
});
