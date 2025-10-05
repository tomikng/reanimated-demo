import { StyleSheet, View } from 'react-native';
import { Link } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function EnteringExiting() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.linksContainer}>
        <Link href="/fade-animation">
          <ThemedText style={styles.link}>FadeIn / FadeOut</ThemedText>
        </Link>
        <Link href="/slide-animation">
          <ThemedText style={styles.link}>SlideInLeft / SlideOutRight</ThemedText>
        </Link>
        <Link href="/zoom-animation">
          <ThemedText style={styles.link}>ZoomIn / ZoomOut</ThemedText>
        </Link>
        <Link href="/bounce-animation">
          <ThemedText style={styles.link}>BounceIn / BounceOut</ThemedText>
        </Link>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  linksContainer: {
    gap: 20,
  },
  link: {
    fontSize: 18,
    color: '#007AFF',
    textDecorationLine: 'underline',
  },
});
