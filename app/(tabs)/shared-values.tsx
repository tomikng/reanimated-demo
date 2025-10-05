import { StyleSheet, View, TouchableOpacity, TextInput } from 'react-native';
import Animated, { 
  useSharedValue, 
  useDerivedValue, 
  useAnimatedStyle, 
  useAnimatedProps,
  useAnimatedScrollHandler,
  withSpring,
  withTiming,
  withDecay,
  Easing
} from 'react-native-reanimated';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export default function SharedValues() {
  const offset = useSharedValue(0);
  
  const doubleOffset = useDerivedValue(() => {
    return offset.value * 2;
  });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: offset.value }],
    };
  });

  const animatedDoubleStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: doubleOffset.value }],
    };
  });

  const animatedProps = useAnimatedProps(() => {
    return {
      text: Math.round(offset.value).toString(),
    } as any;
  });

  const scrollY = useSharedValue(0);
  
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const noAnimation = useSharedValue(0);
  const timingValue = useSharedValue(0);
  const springValue = useSharedValue(0);
  const decayValue = useSharedValue(0);

  const noAnimationProps = useAnimatedProps(() => ({
    text: Math.round(noAnimation.value).toString(),
  } as any));

  const timingProps = useAnimatedProps(() => ({
    text: Math.round(timingValue.value).toString(),
  } as any));

  const springProps = useAnimatedProps(() => ({
    text: Math.round(springValue.value).toString(),
  } as any));

  const decayProps = useAnimatedProps(() => ({
    text: Math.round(decayValue.value).toString(),
  } as any));

  const handlePress = () => {
    offset.value = withSpring(offset.value === 0 ? 100 : 0);
  };

  const handleAnimationDemo = () => {
    const target = noAnimation.value === 0 ? 100 : 0;
    
    noAnimation.value = target;
    
    timingValue.value = withTiming(target, {
      duration: 1000,
      easing: Easing.inOut(Easing.ease),
    });
    
    springValue.value = withSpring(target, {
      damping: 10,
      stiffness: 100,
    });
    
    decayValue.value = withDecay({
      velocity: target === 100 ? 500 : -500,
      deceleration: 0.995,
    });
  };

  return (
    <ThemedView style={styles.container}>
      <Animated.ScrollView 
        contentContainerStyle={styles.scrollContent}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      >
        {/* Timing Functions Demo */}
        <View style={styles.timingSection}>
          <TouchableOpacity style={styles.button} onPress={handleAnimationDemo}>
            <ThemedText style={styles.buttonText}>Compare Animations</ThemedText>
          </TouchableOpacity>

          <View style={styles.timingGrid}>
            <View style={styles.timingItem}>
              <ThemedText style={styles.timingLabel}>No Animation</ThemedText>
              <AnimatedTextInput
                style={[styles.timingInput, styles.noAnimInput]}
                editable={false}
                animatedProps={noAnimationProps}
                defaultValue="0"
              />
              <ThemedText style={styles.timingCode}>value = 100</ThemedText>
            </View>

            <View style={styles.timingItem}>
              <ThemedText style={styles.timingLabel}>withTiming()</ThemedText>
              <AnimatedTextInput
                style={[styles.timingInput, styles.timingAnimInput]}
                editable={false}
                animatedProps={timingProps}
                defaultValue="0"
              />
              <ThemedText style={styles.timingCode}>withTiming(100)</ThemedText>
            </View>

            <View style={styles.timingItem}>
              <ThemedText style={styles.timingLabel}>withSpring()</ThemedText>
              <AnimatedTextInput
                style={[styles.timingInput, styles.springAnimInput]}
                editable={false}
                animatedProps={springProps}
                defaultValue="0"
              />
              <ThemedText style={styles.timingCode}>withSpring(100)</ThemedText>
            </View>

            <View style={styles.timingItem}>
              <ThemedText style={styles.timingLabel}>withDecay()</ThemedText>
              <AnimatedTextInput
                style={[styles.timingInput, styles.decayAnimInput]}
                editable={false}
                animatedProps={decayProps}
                defaultValue="0"
              />
              <ThemedText style={styles.timingCode}>withDecay({'{'}...{'}'})</ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.divider} />

        <TouchableOpacity style={styles.button} onPress={handlePress}>
          <ThemedText style={styles.buttonText}>Animate</ThemedText>
        </TouchableOpacity>

        {/* Box using offset */}
        <View style={styles.demoSection}>
          <ThemedText style={styles.label}>offset.value (useAnimatedStyle)</ThemedText>
          <Animated.View style={[styles.box, styles.blueBox, animatedStyle]}>
            <ThemedText style={styles.boxText}>1x</ThemedText>
          </Animated.View>
        </View>

        {/* Box using doubleOffset */}
        <View style={styles.demoSection}>
          <ThemedText style={styles.label}>doubleOffset (useDerivedValue)</ThemedText>
          <Animated.View style={[styles.box, styles.greenBox, animatedDoubleStyle]}>
            <ThemedText style={styles.boxText}>2x</ThemedText>
          </Animated.View>
        </View>

        {/* AnimatedProps example */}
        <View style={styles.demoSection}>
          <ThemedText style={styles.label}>offset value (useAnimatedProps)</ThemedText>
          <AnimatedTextInput
            style={styles.textInput}
            editable={false}
            animatedProps={animatedProps}
            defaultValue="0"
          />
        </View>
      </Animated.ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 32,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  demoSection: {
    marginBottom: 32,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    opacity: 0.7,
  },
  box: {
    width: 80,
    height: 80,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  blueBox: {
    backgroundColor: '#007AFF',
  },
  greenBox: {
    backgroundColor: '#34C759',
  },
  boxText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  textInput: {
    backgroundColor: '#2C2C2E',
    color: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    borderWidth: 1,
    borderColor: '#3A3A3C',
  },
  scrollIndicator: {
    backgroundColor: '#FF9500',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  spacer: {
    height: 400,
  },
  timingSection: {
    marginBottom: 32,
  },
  timingGrid: {
    gap: 16,
  },
  timingItem: {
    alignItems: 'center',
  },
  timingLabel: {
    fontSize: 12,
    marginBottom: 8,
    opacity: 0.7,
    fontWeight: '600',
  },
  timingInput: {
    width: '100%',
    padding: 12,
    borderRadius: 8,
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    borderWidth: 2,
  },
  noAnimInput: {
    backgroundColor: '#FF3B30',
    color: '#FFFFFF',
    borderColor: '#FF453A',
  },
  timingAnimInput: {
    backgroundColor: '#007AFF',
    color: '#FFFFFF',
    borderColor: '#0A84FF',
  },
  springAnimInput: {
    backgroundColor: '#34C759',
    color: '#FFFFFF',
    borderColor: '#30D158',
  },
  decayAnimInput: {
    backgroundColor: '#FF9500',
    color: '#FFFFFF',
    borderColor: '#FF9F0A',
  },
  timingCode: {
    fontSize: 11,
    marginTop: 6,
    opacity: 0.6,
    fontFamily: 'monospace',
  },
  divider: {
    height: 1,
    backgroundColor: '#3A3A3C',
    marginVertical: 32,
  },
});
