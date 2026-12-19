export type ViewportTier = 'desktop' | 'tablet' | 'mobile';

export type ExperiencePhase =
  | 'loading'
  | 'opening'
  | 'hero-intro'
  | 'ready';

export type SceneId =
  | 'hero'
  | 'woman'
  | 'athlete'
  | 'family'
  | 'explosion'
  | 'natural'
  | 'welcome';

export interface ResponsiveImageSet {
  desktop: string;
  tablet: string;
  mobile: string;
  alt: string;
  objectPosition?: {
    desktop: string;
    tablet: string;
    mobile: string;
  };
}

export interface SceneAnchorConfig {
  /** Normalized coordinates (0..1) inside the scene's photo frame container matching the photographed jar center. */
  xPct: number;
  yPct: number;
  /** Jar height as a fraction of the rendered photo frame height (0..1). */
  heightPct: number;
  rotY: number;
  rotZ: number;
}

export interface ResponsiveAnchors {
  desktop: SceneAnchorConfig;
  tablet: SceneAnchorConfig;
  mobile: SceneAnchorConfig;
}

export interface ProductCatalogItem {
  id: string;
  name: string;
  format: string;
  description: string;
  /** Optionnel : laisser undefined pour éviter tout prix inventé jusqu'à confirmation par la marque. */
  priceFcfa?: number;
  image: string;
  details: string[];
}

export interface SceneTelemetryState {
  phase: ExperiencePhase;
  /** 0..6 continuous scroll coordinate across the 7 storytelling sections. */
  scrollScenePos: number;
  /** Active integer scene index (0..6). */
  activeScene: number;
  /** Opening sequence progress 0..1 (lid unscrews, lifts, jar tilts left, light blooms). */
  openingProgress: number;
  /** Overall page scroll progress 0..1. */
  globalProgress: number;
}
