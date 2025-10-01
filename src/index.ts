import { findNodeHandle, Platform } from 'react-native';
import ExpoHeroTransitionsModule from './ExpoHeroTransitionsModule';
import type { ModalAnimationType, NavigationAnimationType } from './ExpoHeroTransitions.types';

// Re-export types
export type {
  HeroModifier,
  HeroModifierType,
  ModalAnimationType,
  NavigationAnimationType,
} from './ExpoHeroTransitions.types';

// Export the native view component
export { HeroView } from './ExpoHeroTransitionsView';

/**
 * Enable Hero transitions on the navigation controller
 * Call this once when your app starts
 */
export function enableHeroOnNavigationController(): void {
  if (Platform.OS !== 'ios') {
    return;
  }
  ExpoHeroTransitionsModule.enableHeroOnNavigationController();
}

/**
 * Enable or disable Hero transitions for a view controller
 * @param ref - React ref to a view
 * @param enabled - Whether to enable Hero (default: true)
 */
export function enableHero(ref: any, enabled: boolean = true): void {
  if (Platform.OS !== 'ios') {
    console.warn('Hero transitions are only supported on iOS');
    return;
  }

  const viewTag = findNodeHandle(ref);
  if (viewTag) {
    ExpoHeroTransitionsModule.enableHero(viewTag, enabled);
  } else {
    console.warn('Could not find view tag for ref');
  }
}

/**
 * Set a Hero ID for matched view transitions
 * @param ref - React ref to a view
 * @param heroId - Unique identifier for the view
 */
export function setHeroId(ref: any, heroId: string): void {
  if (Platform.OS !== 'ios') {
    return;
  }

  const viewTag = findNodeHandle(ref);
  if (viewTag) {
    ExpoHeroTransitionsModule.setHeroId(viewTag, heroId);
  } else {
    console.warn('Could not find view tag for ref');
  }
}

/**
 * Set Hero modifiers for animation effects
 * @param ref - React ref to a view
 * @param modifiers - Array of Hero modifiers
 */
export function setHeroModifiers(ref: any, modifiers: any[]): void {
  if (Platform.OS !== 'ios') {
    return;
  }

  const viewTag = findNodeHandle(ref);
  if (viewTag) {
    ExpoHeroTransitionsModule.setHeroModifiers(viewTag, modifiers);
  } else {
    console.warn('Could not find view tag for ref');
  }
}

/**
 * Set the default modal animation type
 * @param type - Animation type for modal presentations
 */
export function setModalAnimationType(type: ModalAnimationType): void {
  if (Platform.OS !== 'ios') {
    return;
  }

  ExpoHeroTransitionsModule.setModalAnimationType(type);
}

/**
 * Set the default navigation animation type
 * @param type - Animation type for navigation transitions
 */
export function setNavigationAnimationType(type: NavigationAnimationType): void {
  if (Platform.OS !== 'ios') {
    return;
  }

  ExpoHeroTransitionsModule.setNavigationAnimationType(type);
}

/**
 * Add a listener for transition events
 * @param event - Event type ('start' or 'complete')
 * @param callback - Callback function
 * @returns Subscription object with remove() method
 */
export function addTransitionListener(
  event: 'start' | 'complete',
  callback: (params: { from: string; to: string }) => void
) {
  if (Platform.OS !== 'ios') {
    return { remove: () => {} };
  }

  const eventName = event === 'start' ? 'onTransitionStart' : 'onTransitionComplete';
  return ExpoHeroTransitionsModule.addListener(eventName, callback);
}