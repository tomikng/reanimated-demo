import { StyleSheet, View } from 'react-native';
import { Link } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function LayoutTransition() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.linksContainer}>
        <Link href="/entering-exiting">
          <ThemedText style={styles.link}>Entering & Exiting Animations</ThemedText>
        </Link>
        <Link href="/layout-transitions">
          <ThemedText style={styles.link}>Layout Transitions</ThemedText>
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
