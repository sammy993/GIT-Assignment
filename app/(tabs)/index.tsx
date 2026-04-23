import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>

      {/* Header */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Samuel's First App</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* About Section */}
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Welcome to My App👋</ThemedText>
        <ThemedText>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eos nisi iure numquam voluptatem maiores! Iusto.!
        </ThemedText>

        <ThemedText>
          Lorem ipsum dolor sit amet.
        </ThemedText>
      </ThemedView>


    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionContainer: {
    gap: 8,
    marginBottom: 12,
  },
  reactLogo: {
    height: 160,
    width: 260,
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
});