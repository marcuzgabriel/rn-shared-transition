import { NativeModule, requireNativeModule } from 'expo';
import type { 
  ExpoHeroTransitionsModuleEvents,
  HeroModifier,
  ModalAnimationType,
  NavigationAnimationType
} from './ExpoHeroTransitions.types';

declare class ExpoHeroTransitionsModule extends NativeModule<ExpoHeroTransitionsModuleEvents> {
  /**
   * Enable Hero on the root navigation controller
   */
  enableHeroOnNavigationController(): void;
  
  /**
   * Enable or disable Hero transitions for a view controller
   * @param viewTag - The React Native view tag
   * @param enabled - Whether Hero should be enabled
   */
  enableHero(viewTag: number, enabled: boolean): void;
  
  /**
   * Set a Hero ID for a view to enable matched transitions
   * @param viewTag - The React Native view tag
   * @param heroId - The Hero ID string
   */
  setHeroId(viewTag: number, heroId: string): void;
  
  /**
   * Set Hero modifiers for animation effects
   * @param viewTag - The React Native view tag
   * @param modifiers - Array of Hero modifiers
   */
  setHeroModifiers(viewTag: number, modifiers: HeroModifier[]): void;
  
  /**
   * Set the default animation type for modal presentations
   * @param type - The animation type
   */
  setModalAnimationType(type: ModalAnimationType): void;
  
  /**
   * Set the default animation type for navigation transitions
   * @param type - The animation type
   */
  setNavigationAnimationType(type: NavigationAnimationType): void;
}

export default requireNativeModule<ExpoHeroTransitionsModule>('ExpoHeroTransitions');