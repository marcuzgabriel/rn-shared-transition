import { Stack } from 'expo-router';
import { useEffect } from 'react';
import * as HeroTransitions from 'expo-hero-transitions';

export default function Layout() {
  useEffect(() => {
    // Enable Hero on the navigation controller when the app starts
    HeroTransitions.enableHeroOnNavigationController();
  }, []);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
                animation: 'none', // Disable React Navigation animations to let Hero handle it
        presentation: 'card',
      }}
    />
  );
}