import { StyleSheet, View } from 'react-native';
import { useEffect } from 'react';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withRepeat,
  Easing
} from 'react-native-reanimated';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const march = {
  "0%": { transform: [{ translateX: 0 }, { rotateZ: '0deg' }], backgroundColor: '#007AFF' },
  "25%": { transform: [{ translateX: 75 }, { rotateZ: '90deg' }], backgroundColor: '#34C759' },
  "50%": { transform: [{ translateX: 150 }, { rotateZ: '180deg' }], backgroundColor: '#FF9500' },
  "75%": { transform: [{ translateX: 225 }, { rotateZ: '270deg' }], backgroundColor: '#FF3B30' },
  "100%": { transform: [{ translateX: 260 }, { rotateZ: '360deg' }], backgroundColor: '#007AFF' },
};

export default function CSSAnimations() {

  return (
    <ThemedView style={styles.container}>
      <View style={styles.animationArea}>
        <Animated.View style={[styles.box, {
            animationName: march, // THIS IS THE KEY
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
    alignItems: 'flex-start',
  },
  box: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
});
