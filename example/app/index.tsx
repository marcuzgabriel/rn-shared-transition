import React, { useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Link } from 'expo-router';
import { HeroView } from 'expo-hero-transitions';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.header}>Home Screen</Text>
        <Text style={styles.description}>
          Tap the card to see Hero transition animation
        </Text>

        <Link href="/detail" asChild>
          <TouchableOpacity style={styles.card} activeOpacity={0.8}>
            <HeroView heroId="sharedImage" style={styles.smallImage}>
              <Image
                source={{ uri: 'https://picsum.photos/200' }}
                style={styles.smallImage}
              />
            </HeroView>
            <HeroView heroId="sharedTitle">
              <Text style={styles.cardTitle}>
                Tap to Navigate
              </Text>
            </HeroView>
            <Text style={styles.cardDescription}>
              Using HeroView components
            </Text>
          </TouchableOpacity>
        </Link>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            🎯 The image and title will smoothly transition to the next screen
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
    lineHeight: 22,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    marginBottom: 20,
  },
  smallImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  cardDescription: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
  infoBox: {
    backgroundColor: '#e3f2fd',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#2196f3',
  },
  infoText: {
    fontSize: 15,
    color: '#1565c0',
    lineHeight: 22,
  },
});