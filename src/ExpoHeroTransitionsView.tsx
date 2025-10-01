import { requireNativeViewManager } from 'expo-modules-core';
import * as React from 'react';
import { ViewProps } from 'react-native';

export type HeroViewProps = ViewProps & {
  heroId: string;
};

const NativeView: React.ComponentType<HeroViewProps> =
  requireNativeViewManager('ExpoHeroTransitions');

export function HeroView(props: HeroViewProps) {
  return <NativeView {...props} />;
}