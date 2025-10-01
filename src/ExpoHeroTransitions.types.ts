// Event types that the native module can emit
export type ExpoHeroTransitionsModuleEvents = {
  onTransitionStart: (params: { from: string; to: string }) => void;
  onTransitionComplete: (params: { from: string; to: string }) => void;
};

// Hero modifier types
export type HeroModifierType = 
  | 'fade'
  | 'scale' 
  | 'translate'
  | 'rotate'
  | 'cascade'
  | 'delay';

// Structure for a Hero modifier
export interface HeroModifier {
  type: HeroModifierType;
  value?: number | { x?: number; y?: number; z?: number };
}

// Animation types for modal presentations
export type ModalAnimationType = 
  | 'auto'
  | 'fade'
  | 'zoom'
  | 'zoomOut'
  | 'slide';

// Animation types for navigation transitions
export type NavigationAnimationType = 
  | 'auto'
  | 'fade'
  | 'none';