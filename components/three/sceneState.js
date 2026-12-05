// Shared, mutable state read every frame by the 3D scenes (no React re-renders).
export const sceneState = {
  progress: 0,
  stage: 0, // continuous: 0 hero … 7 contact, driven by which [data-scene] section is on screen
  heroIntro: 0,
  pointerX: 0,
  pointerY: 0,
  reduced: false,
  mobile: false,
  variant: 'mess', // 'mess' | 'phone' | 'flight' | 'business' | 'tower'
  // per-style controls (written by SceneControls)
  ordered: 0, // mess: 0 = chaos, 1 = automated
  phoneScreen: 0, // phone: 0 support, 1 leads, 2 dashboard
  segment: 0, // business: index into segments
  segmentAt: 0, // time the segment changed (for a pop animation)
  towerLevel: 0, // tower: 0..3
}
