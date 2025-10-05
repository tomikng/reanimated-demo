import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import Animated from 'react-native-reanimated';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function CSSTransition() {
  const [isToggled, setIsToggled] = useState(false);

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => setIsToggled(!isToggled)}
      >
        <ThemedText style={styles.buttonText}>Toggle</ThemedText>
      </TouchableOpacity>

      <View style={styles.section}>
        <ThemedText style={styles.label}>Without Transition</ThemedText>
        <Animated.View
          style={[
            styles.box,
            {
              width: isToggled ? 240 : 120,
              backgroundColor: isToggled ? '#FF3B30' : '#007AFF',
            },
          ]}
        >
          <ThemedText style={styles.boxText}>Box</ThemedText>
        </Animated.View>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.label}>With CSS Transition</ThemedText>
        <Animated.View
          style={[
            styles.box,
            {
              width: isToggled ? 240 : 120,
              backgroundColor: isToggled ? '#FF3B30' : '#007AFF',
              transitionProperty: ['width','backgroundColor'],
              transitionDuration: '300ms',
            },
          ]}
        >
          <ThemedText style={styles.boxText}>Box</ThemedText>
        </Animated.View>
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
    marginBottom: 30,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    marginBottom: 30,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  box: {
    height: 80,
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
