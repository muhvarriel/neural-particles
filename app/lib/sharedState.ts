/**
 * Shared mutable state for hand tracking data
 * This allows efficient communication between components without React re-renders
 * @module lib/sharedState
 */

import type { SharedState } from "./constants";

/**
 * Global mutable state object
 * Updated by HandController and read by ParticleSystem
 *
 * @property handDetected - Whether a hand is currently detected
 * @property pinchDistance - Normalized distance between thumb and index (0-1.5)
 * @property handX - Horizontal hand position in normalized space (0-1)
 */
export const sharedState: SharedState = {
  handDetected: false,
  pinchDistance: 1.0,
  handX: 0.5,
};
