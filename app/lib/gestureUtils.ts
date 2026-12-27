/**
 * Pure helper utilities for gesture math and shape navigation
 * @module lib/gestureUtils
 */

import {
  type GestureDirection,
  type NormalizedLandmark,
  type ShapeType,
  GESTURE_CONSTANTS,
  SHAPE_LIST,
} from "./constants";

/**
 * Calculate 2D Euclidean distance between two normalized landmarks
 */
export const calculateDistance = (
  a: NormalizedLandmark,
  b: NormalizedLandmark,
): number => {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
};

/**
 * Normalize pinch distance to [0, PINCH_MAX_VALUE]
 */
export const normalizePinchDistance = (rawDistance: number): number => {
  const normalized =
    (rawDistance - GESTURE_CONSTANTS.PINCH_MIN_DISTANCE) *
    GESTURE_CONSTANTS.PINCH_SCALE_FACTOR;
  return Math.max(0, Math.min(GESTURE_CONSTANTS.PINCH_MAX_VALUE, normalized));
};

/**
 * Get next shape in cycle based on direction with wrap-around
 */
export const getNextShape = (
  current: ShapeType,
  direction: GestureDirection,
): ShapeType => {
  const currentIndex = SHAPE_LIST.indexOf(current);
  const length = SHAPE_LIST.length;

  const newIndex =
    direction === "next"
      ? (currentIndex + 1) % length
      : (currentIndex - 1 + length) % length;

  return SHAPE_LIST[newIndex];
};
